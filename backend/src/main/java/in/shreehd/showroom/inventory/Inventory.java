package in.shreehd.showroom.inventory;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.security.Principal;
import java.time.*;
import java.util.*;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/v1/admin/inventory")
class Inventory {
    private final JdbcClient sql;
    Inventory(JdbcClient sql){this.sql=sql;}

    enum Change { RECEIVE, RESERVE, RELEASE, SOLD, DAMAGED, RETURNED, CORRECTION }
    record Lot(String code,String product,String location,LocalDate arrival,String unit,String finish,
               BigDecimal thickness,BigDecimal quantity,BigDecimal reserved,long version){}
    record Movement(String lot,String kind,BigDecimal change,BigDecimal reserved,String reason, Instant occurred){}
    record Overview(List<Lot> lots,List<Movement> history){}

    @GetMapping
    @PreAuthorize("hasAuthority('inventory:read')")
    public Overview overview(@RequestParam(defaultValue="1") @Min(1) @Max(10000) int page){
        var lots=sql.sql("""
            select l.code,p.name as product,l.location,l.arrival,l.unit,l.finish,l.thickness,l.quantity,l.reserved,l.version
            from inventory_lots l join products p on l.product_id=p.id order by l.arrival desc,l.code limit 30 offset ?
            """).param((page-1)*30).query(Lot.class).list();
        var history=sql.sql("""
            select l.code,m.kind,m.quantity_delta,m.reserved_delta,m.reason,m.created_at
            from stock_movements m join inventory_lots l on l.id=m.lot_id
            order by m.created_at desc,m.id limit 25
            """).query((r,i)->new Movement(r.getString(1),r.getString(2),r.getBigDecimal(3),r.getBigDecimal(4),
                    r.getString(5),r.getTimestamp(6).toInstant())).list();
        return new Overview(lots,history);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @PreAuthorize("hasAuthority('inventory:update') and hasAuthority('inventory:adjust')")
    @Transactional
    public void move(Principal actor, @RequestParam @Pattern(regexp="[A-Za-z0-9_-]{1,40}") String code,
            @RequestParam Change kind,@RequestParam @Digits(integer=12,fraction=3) BigDecimal amount,
            @RequestParam @Size(max=300) @NotBlank String reason, @RequestParam long version,
            @RequestParam(defaultValue="") String product,@RequestParam(defaultValue="") @Size(max=120) String location,
            @RequestParam(required=false) LocalDate arrival,@RequestParam(defaultValue="") String unit,
            @RequestParam(defaultValue="") @Size(max=60) String finish,
            @RequestParam(required=false) @Positive @Digits(integer=6,fraction=2) BigDecimal thickness){
        if(amount.signum()==0 || (amount.signum()<0 && kind!=Change.CORRECTION))
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
        if(version==-1){
            if(kind!=Change.RECEIVE || arrival==null || location.isBlank() || finish.isBlank())
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
            int rows=sql.sql("""
                insert into inventory_lots(product_id,code,location,arrival,unit,finish,thickness)
                select id,?,?,?,?,?,? from products where slug=?
                """).params(code,location,arrival,unit,finish,thickness,product).update();
            if(rows!=1) throw new ResponseStatusException(HttpStatus.NOT_FOUND);
            version=0;
        }
        BigDecimal stock=switch(kind){
            case RECEIVE,RETURNED,CORRECTION -> amount;
            case SOLD,DAMAGED -> amount.negate();
            default -> BigDecimal.ZERO;
        };
        BigDecimal held=switch(kind){
            case RESERVE -> amount;
            case RELEASE -> amount.negate();
            default -> BigDecimal.ZERO;
        };
        UUID id=sql.sql("""
            update inventory_lots set quantity=quantity+?,reserved=reserved+?,version=version+1
            where code=? and version=? and reserved+?>=0 and quantity+?>=reserved+? returning id
            """).params(stock,held,code,version,held,stock,held).query(UUID.class).optional()
                .orElseThrow(()->new ResponseStatusException(HttpStatus.CONFLICT));
        int rows=sql.sql("""
            insert into stock_movements(lot_id,actor,kind,quantity_delta,reserved_delta,reason)
            select ?,id,?,?,?,? from users where email=? and enabled
            """).params(id,kind.name(),stock,held,reason,actor.getName()).update();
        if(rows!=1)throw new ResponseStatusException(HttpStatus.FORBIDDEN);
    }
}
