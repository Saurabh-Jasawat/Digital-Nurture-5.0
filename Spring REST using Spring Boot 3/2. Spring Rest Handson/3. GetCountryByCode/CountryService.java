import java.util.*;
import org.springframework.stereotype.Service;

@Service
public class CountryService{
public Country getCountry(String code){
List<Country> list=Arrays.asList(
new Country("IN","India"),
new Country("US","United States")
);
for(Country c:list){
if(c.getCode().equalsIgnoreCase(code))
return c;
}
return null;
}
}