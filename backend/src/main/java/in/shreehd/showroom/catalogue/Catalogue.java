package in.shreehd.showroom.catalogue;

import java.util.*;
import java.sql.*;
import org.springframework.core.io.*;
import org.springframework.http.*;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/v1")
class Catalogue {
    static final Set<String> REFERENCES = Set.of("bath","kitchen","quarry","ivory","bronze","grey","white",
            "noir","granite_tile","granite_tile_02","granite_tile_03","slate_floor","marble_01");
    private final JdbcClient sql;
    Catalogue(JdbcClient sql) { this.sql=sql; }

    record Category(String slug,String name,String description,String image,int position,boolean published,long version) {}
    record Product(String code,String slug,String name,String category,String description,String colour,
                   String pattern,String origin,String care,String availability,String image,boolean featured,
                   boolean sample, boolean fresh, Map<String,List<String>> attributes) {}
    record Listing(List<Product> items,int page,int size,long total,long pages,boolean next,boolean previous) {}
    record Editable(Product product,boolean published,long version) {}

    @GetMapping(value="/public/images/{key}",produces=MediaType.IMAGE_JPEG_VALUE)
    ResponseEntity<Resource> photo(@PathVariable String key) {
        if (!REFERENCES.contains(key)) throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        return ResponseEntity.ok().cacheControl(CacheControl.noStore()).contentType(MediaType.IMAGE_JPEG)
                .body(new ClassPathResource("references/"+key+".jpg"));
    }

    @GetMapping("/public/categories")
    List<Category> categories(){
        return sql.sql("select slug,name,description,image,position,published,version from categories where published order by position,slug")
                .query(Category.class).list();
    }

    private static final String PROJECTION = """
        select p.*, exists(select 1 from inventory_lots l where l.product_id=p.id
            and l.arrival between current_date-30 and current_date) as fresh,
            array(select kind||':'||value from product_attributes a where a.product_id=p.id order by kind,value) as specs
        from products p join categories c on c.slug=p.category
        """;

    private Product product(ResultSet r) throws SQLException {
        Map<String,List<String>> attributes=new TreeMap<>();
        for (String pair:(String[]) r.getArray("specs").getArray()){
            int colon=pair.indexOf(':');
            attributes.computeIfAbsent(pair.substring(0,colon), k -> new ArrayList<>()).add(pair.substring(colon+1));
        }
        return new Product(r.getString("code"),r.getString("slug"),r.getString("name"),r.getString("category"),
                r.getString("description"),r.getString("colour"),r.getString("pattern"),r.getString("origin"),
                r.getString("care"),r.getString("availability"),r.getString("image"),r.getBoolean("featured"),
                r.getBoolean("sample"),r.getBoolean("fresh"),attributes);
    }

    @GetMapping("/public/products/{slug}")
    Product detail(@PathVariable String slug) {
        return sql.sql(PROJECTION+" where p.published and c.published and p.slug=?").param(slug)
                .query((r,i)->product(r)).optional().orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND));
    }

    @GetMapping("/public/products")
    Listing list(@RequestParam Map<String,String> filters,
                 @RequestParam(defaultValue="1") int page, @RequestParam(defaultValue="9") int size) {
        if (page<1 || page>10000 || size<1 || size>48 || filters.values().stream().anyMatch(x->x.length()>120))
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
        StringBuilder where=new StringBuilder(" where p.published and c.published");
        List<Object> args=new ArrayList<>();
        String q=filters.getOrDefault("q","").strip();
        if(!q.isBlank()){
            where.append("""
                 and (strpos(lower(concat_ws(' ',p.name,p.code,p.origin,p.colour,p.pattern,c.name,p.description)),lower(?))>0
                   or exists(select 1 from product_attributes a where a.product_id=p.id and strpos(lower(a.value),lower(?))>0))
                """);
            args.add(q);
            args.add(q);
        }
        for(String field:List.of("category","colour","pattern","origin","availability")){
            String value=filters.getOrDefault(field,"").strip();
            if(!value.isBlank()){
                where.append(" and lower(p.").append(field).append(")=lower(?)");
                args.add(value);
            }
        }
        for(String kind:List.of("finish","application","thickness","collection","format")){
            String value=filters.getOrDefault(kind,"").strip();
            if(!value.isBlank()){
                where.append(" and exists(select 1 from product_attributes a where a.product_id=p.id and a.kind=? and lower(a.value)=lower(?))");
                args.add(kind);
                args.add(value);
            }
        }
        if("true".equals(filters.get("featured"))) where.append(" and p.featured");
        if("true".equals(filters.get("fresh"))) where.append(" and exists(select 1 from inventory_lots l where l.product_id=p.id and l.arrival between current_date-30 and current_date)");
        String sort=switch(filters.getOrDefault("sort","")){
            case "az" -> "p.name";
            case "za" -> "p.name desc";
            case "newest" -> "p.created_at desc";
            default -> "p.featured desc,p.name";
        };
        long total=sql.sql("select count(*) from products p join categories c on c.slug=p.category"+where)
                .params(args).query(Long.class).single();
        args.add(size);
        args.add((page-1)*size);
        var items=sql.sql(PROJECTION+where+" order by "+sort+",p.slug limit ? offset ?")
                .params(args).query((r,i)->product(r)).list();
        long pages=(total+size-1)/size;
        return new Listing(items,page,size,total,pages,page<pages,page>1);
    }

    @GetMapping("/admin/products")
    @PreAuthorize("hasAuthority('product:read')")
    public List<Editable> manage(@RequestParam(defaultValue="1") int page) {
        if(page<1||page>10000) throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
        return sql.sql(PROJECTION+" order by p.updated_at desc,p.slug limit 30 offset ?")
                .param((page-1)*30).query((r,i)->new Editable(product(r),r.getBoolean("published"),r.getLong("version"))).list();
    }
}
