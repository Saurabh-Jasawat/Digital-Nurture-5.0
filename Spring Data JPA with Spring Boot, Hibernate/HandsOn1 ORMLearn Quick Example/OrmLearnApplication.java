import java.util.List;
import org.springframework.boot.*;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.ApplicationContext;

@SpringBootApplication
public class OrmLearnApplication{

private static CountryService countryService;

public static void main(String[] args){

ApplicationContext context=SpringApplication.run(OrmLearnApplication.class,args);

countryService=context.getBean(CountryService.class);

List<Country> countries=countryService.getAllCountries();

System.out.println(countries);

}

}
