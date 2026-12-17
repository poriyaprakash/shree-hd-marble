package in.shreehd.showroom.sales;

import java.math.BigDecimal;
import java.security.Principal;
import java.time.LocalDate;
import java.util.*;
import jakarta.validation.constraints.*;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/v1")
class Requests {
    private final JdbcClient db;
    Requests(JdbcClient db){this.db=db;}
    private UUID actor(Principal person){
        return db.sql("select id from users where email=? and enabled").param(person.getName()).query(UUID.class)
                .optional().orElseThrow(()->new ResponseStatusException(HttpStatus.FORBIDDEN));
    }
    private static final Map<String,List<String>> STEPS = Map.of(
        "New",List.of("Contacted","Cancelled"),
        "Contacted",List.of("Requirement Confirmed","Cancelled","Lost"),
        "Requirement Confirmed",List.of("Quotation Prepared","Completed","Cancelled","Lost"),
        "Quotation Prepared",List.of("Quotation Sent","Cancelled"),
        "Quotation Sent",List.of("Negotiation","Confirmed","Lost","Cancelled"),
        "Negotiation",List.of("Quotation Prepared","Confirmed","Lost","Cancelled"),
        "Confirmed",List.of("Completed","Cancelled")
    );

    @PostMapping("/customer/shortlist")
    @Transactional
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void save(Principal person,@RequestParam @Size(max=96) String slug,
            @RequestParam(defaultValue="save") @Pattern(regexp="save|remove|add") String action,
            @RequestParam(defaultValue="1") @Positive @Digits(integer=10,fraction=3) BigDecimal quantity,
            @RequestParam(defaultValue="sq ft") @Pattern(regexp="sq ft|sq m|slab|piece|ton") String unit,
            @RequestParam(defaultValue="") @Size(max=50) String thickness,
            @RequestParam(defaultValue="") @Size(max=60) String finish,
            @RequestParam(defaultValue="") @Size(max=80) String room,
            @RequestParam(defaultValue="") @Size(max=600) String notes){
        UUID uid=actor(person);
        db.sql("select id from users where id=? for update").param(uid).query(UUID.class).single();
        if(action.equals("remove")){
            db.sql("delete from shortlist_items where user_id=? and product_id=(select id from products where slug=?)")
                    .params(uid,slug).update();
            return;
        }
        String change = action.equals("add") ? " do nothing" : """
            do update set quantity=excluded.quantity, unit=excluded.unit, thickness=excluded.thickness,
            finish=excluded.finish,room=excluded.room,notes=excluded.notes
            """;
        int rows=db.sql("""
            insert into shortlist_items(user_id,product_id,quantity,unit,thickness,finish,room,notes)
            select ?,p.id,?,?,?,?,?,? from products p join categories c on c.slug=p.category
            where p.slug=? and p.published and c.published
            and (select count(*) from shortlist_items where user_id=? and product_id<>p.id)<30
            on conflict(user_id,product_id)
            """+change).params(uid,quantity,unit,thickness,finish,room,notes,slug,uid).update();
        if(rows==0 && !action.equals("add"))throw new ResponseStatusException(HttpStatus.CONFLICT);
        if(rows==0 && !db.sql("select exists(select 1 from shortlist_items i join products p on i.product_id=p.id where user_id=? and p.slug=?)")
                .params(uid,slug).query(Boolean.class).single()) throw new ResponseStatusException(HttpStatus.CONFLICT);
    }

    @GetMapping("/customer/shortlist")
    public List<Map<String,Object>> saved(Principal person){
        return db.sql("""
            select p.slug,p.name,p.image,s.quantity,s.unit,s.thickness,s.finish,s.room,s.notes
            from shortlist_items s join products p on p.id=s.product_id join categories c on c.slug=p.category
            where s.user_id=? and p.published and c.published order by saved_at desc limit 30
            """).param(actor(person)).query().listOfRows();
    }

    record Receipt(String reference){}
    @PostMapping("/customer/inquiries")
    @Transactional
    public Receipt request(Principal person,@RequestParam UUID requestId,
        @RequestParam @Pattern(regexp="General|Product|Wholesale|Sourcing|Shortlist|Project|Showroom") String kind,
        @RequestParam @NotBlank @Size(max=100) String contact,
        @RequestParam @Pattern(regexp="[+]?[0-9]{7,15}") String phone,
        @RequestParam @NotBlank @Size(max=80) String city,@RequestParam @NotBlank @Size(max=80) String state,
        @RequestParam @Size(max=140) String business,@RequestParam @NotBlank @Size(max=70) String customerType,
        @RequestParam @Pattern(regexp="Phone|Email|WhatsApp") String preferred,
        @RequestParam @Size(min=5,max=2000) @NotBlank String message,@RequestParam boolean consent,
        @RequestParam(defaultValue="") @Size(max=96) String slug,
        @RequestParam(defaultValue="1") @Digits(integer=10,fraction=3) @Positive BigDecimal quantity,
        @RequestParam(defaultValue="sq ft") @Pattern(regexp="sq ft|sq m|slab|piece|ton") String unit,
        @RequestParam(defaultValue="") @Size(max=50) String thickness,@RequestParam(defaultValue="") @Size(max=60) String finish){
        if(!consent || (kind.equals("Wholesale") && business.isBlank()))throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
        UUID uid=actor(person);
        var result=db.sql("""
            insert into inquiries(customer_id,request_id,kind,contact,phone,city,state,business,customer_type,preferred,message)
            values(?,?,?,?,?,?,?,?,?,?,?) on conflict(customer_id,request_id) do nothing returning id
            """).params(uid,requestId,kind,contact,phone,city,state,business,customerType,preferred,message)
                .query(UUID.class).optional();
        if(result.isPresent()){
            UUID id=result.get();
            int count=1;
            if(kind.equals("Shortlist")){
                count=db.sql("""
                    insert into inquiry_items
                    select ?,p.id,p.name,s.quantity,s.unit,s.finish,s.thickness,s.room
                    from shortlist_items s join products p on s.product_id=p.id join categories c on c.slug=p.category
                    where s.user_id=? and p.published and c.published
                    """).params(id,uid).update();
            }else if(kind.equals("Product")){
                count=db.sql("""
                    insert into inquiry_items select ?,p.id,p.name,?,?,?,?,''
                    from products p join categories c on c.slug=p.category where p.slug=? and c.published and p.published
                    """).params(id,quantity,unit,finish,thickness,slug).update();
            }
            if(count==0)throw new ResponseStatusException(HttpStatus.CONFLICT);
            db.sql("insert into inquiry_history(inquiry_id,actor,status,internal_note) values(?,?,'New','')")
                    .params(id,uid).update();
        }
        return new Receipt(db.sql("select 'HD-'||sequence_no from inquiries where customer_id=? and request_id=?")
                .params(uid,requestId).query(String.class).single());
    }

    private static final String ITEMS = """
        coalesce((select string_agg(concat_ws(' ',d.description,d.quantity,d.unit,d.finish,d.thickness,d.room),'; ' order by d.description)
        from inquiry_items d where d.inquiry_id=i.id),'') as materials
        """;
    @GetMapping("/customer/inquiries")
    public List<Map<String,Object>> history(Principal person,@RequestParam(defaultValue="1") @Min(1) @Max(10000) int page){
        return db.sql("select 'HD-'||i.sequence_no as reference,i.kind,i.status,i.message,i.created_at,"+ITEMS+
            " from inquiries i where customer_id=? order by sequence_no desc limit 20 offset ?")
            .params(actor(person),(page-1)*20).query().listOfRows();
    }

    @GetMapping("/admin/inquiries")
    @PreAuthorize("hasAuthority('inquiry:read')")
    public Map<String,Object> inbox(@RequestParam(defaultValue="1") @Min(1) @Max(10000) int page,
                                     @RequestParam(defaultValue="") @Size(max=32) String status){
        var rows=db.sql("""
            select i.sequence_no,i.kind,i.status,i.message,i.created_at,i.contact,i.phone,i.city,i.state,i.business,
                i.customer_type,i.preferred,u.email,i.version,i.priority,i.follow_up,a.email as assignee,
                (select string_agg(concat_ws(' · ',h.status,h.internal_note),' / ' order by h.changed_at desc)
                 from inquiry_history h where h.inquiry_id=i.id) as history,
            """ + ITEMS + """
             from inquiries i join users u on i.customer_id=u.id left join users a on a.id=i.assigned_to
             where (?='' or i.status=?) order by i.sequence_no desc limit 20 offset ?
            """).params(status,status,(page-1)*20).query().listOfRows();
        return Map.of("items",rows,"steps",STEPS);
    }

    @PostMapping("/admin/inquiries")
    @Transactional
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @PreAuthorize("hasAuthority('inquiry:update')")
    public void advance(Principal person,@RequestParam long number,@RequestParam long version,
            @RequestParam @Size(max=32) String status,@RequestParam @Size(max=1200) String note,
            @RequestParam @Pattern(regexp="Low|Normal|High") String priority,@RequestParam(required=false) LocalDate followUp,
            @RequestParam(defaultValue="false") boolean assign){
        UUID uid=actor(person);
        String from=db.sql("select status from inquiries where sequence_no=? and version=? for update")
            .params(number,version).query(String.class).optional().orElseThrow(()->new ResponseStatusException(HttpStatus.CONFLICT));
        if(!from.equals(status)&&!STEPS.getOrDefault(from,List.of()).contains(status))
            throw new ResponseStatusException(HttpStatus.CONFLICT);
        UUID id=db.sql("""
            update inquiries set version=version+1,status=?,priority=?,follow_up=?,
            assigned_to=case when ? then ? else assigned_to end where sequence_no=? returning id
            """).params(status,priority,followUp,assign,uid,number).query(UUID.class).single();
        db.sql("insert into inquiry_history(inquiry_id,actor,status,internal_note) values(?,?,?,?)")
            .params(id,uid,status,note).update();
    }
}
