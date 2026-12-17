package in.shreehd.showroom.catalogue;

import jakarta.validation.constraints.*;
import java.util.*;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/v1/admin")
class CatalogueEditor {
    private final JdbcClient db;

    CatalogueEditor(JdbcClient db) { this.db=db; }

    @GetMapping("/categories")
    @PreAuthorize("hasAuthority('product:read')")
    public List<Catalogue.Category> categories(){
        return db.sql("select slug,name,description,image,position,published,version from categories order by position,slug")
                .query(Catalogue.Category.class).list();
    }

    @PostMapping("/categories")
    @PreAuthorize("hasAuthority('product:publish')")
    @Transactional
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void category(Authentication actor,@RequestParam @Size(max=64) @Pattern(regexp="[a-z0-9]+(-[a-z0-9]+)*") String slug,
                         @RequestParam @NotBlank @Size(max=90) String name,@RequestParam @Size(max=600) String description,
                         @RequestParam String image,@RequestParam int position,@RequestParam(defaultValue="false") boolean published,
                         @RequestParam long version) {
        if(!Catalogue.REFERENCES.contains(image)) throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
        int changed=version==-1 ? db.sql("insert into categories(slug,name,description,image,position,published) values(?,?,?,?,?,?)")
                .params(slug,name,description,image,position,published).update()
                : db.sql("update categories set name=?,description=?,image=?,position=?,published=?,version=version+1 where slug=? and version=?")
                .params(name,description,image,position,published,slug,version).update();
        if(changed!=1)throw new ResponseStatusException(HttpStatus.CONFLICT);
        audit(actor,"CATEGORY_EDIT:"+slug);
    }

    @PostMapping("/products")
    @PreAuthorize("hasAuthority('product:publish') and hasAuthority('product:update') and hasAuthority('product:create')")
    @Transactional
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void product(Authentication actor,@RequestParam Map<String,String> values,@RequestParam long version,
            @RequestParam @Size(max=96) @Pattern(regexp="[a-z0-9]+(-[a-z0-9]+)*") String slug,
            @RequestParam @Pattern(regexp="[A-Za-z0-9_-]{1,32}") String code,
            @RequestParam @NotBlank @Size(max=120) String name,@RequestParam @NotBlank @Size(max=2000) String description,
            @RequestParam @NotBlank @Size(max=50) String colour,@RequestParam String category,@RequestParam String image,
            @RequestParam @Size(max=100) String origin,@RequestParam @Size(max=70) String pattern,
            @RequestParam @Size(max=700) String care, @RequestParam String availability,
            @RequestParam(defaultValue="false") boolean featured,@RequestParam(defaultValue="false") boolean published) {
        if(!Catalogue.REFERENCES.contains(image)) throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
        var query=version==-1 ? db.sql("""
            insert into products(code,name,category,description,colour,pattern,origin,care,image,availability,featured,published,slug)
            values(?,?,?,?,?,?,?,?,?,?,?,?,?) returning id
            """).params(code,name,category,description,colour,pattern,origin,care,image,availability,featured,published,slug)
            :db.sql("""
            update products set code=?,name=?,category=?,description=?,colour=?,pattern=?,origin=?,care=?,image=?,
                availability=?,featured=?,published=?,version=version+1,updated_at=now()
            where slug=? and version=? returning id
            """).params(code,name,category,description,colour,pattern,origin,care,image,availability,featured,published,slug,version);
        UUID id=query.query(UUID.class).optional().orElseThrow(()->new ResponseStatusException(HttpStatus.CONFLICT));
        db.sql("delete from product_attributes where product_id=?").param(id).update();
        for(String key:List.of("finish","application","thickness","alias","format","collection")){
            String input=values.getOrDefault(key,"");
            if(input.length()>500)throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
            for(String value:input.split(",")){
                if(value.isBlank())continue;
                if(value.length()>100)throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
                db.sql("insert into product_attributes values(?,?,?) on conflict do nothing").params(id,key,value.strip()).update();
            }
        }
        audit(actor,"PRODUCT_EDIT:"+slug);
    }

    private void audit(Authentication actor,String event){
        db.sql("insert into security_events(user_id,event) select id,? from users where email=?")
                .params(event,actor.getName()).update();
    }
}
