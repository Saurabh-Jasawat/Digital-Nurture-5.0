import org.springframework.context.*;
import org.springframework.context.support.ClassPathXmlApplicationContext;
import org.springframework.web.bind.annotation.*;

@RestController
public class CountryController{

@RequestMapping("/country")
public Country getCountryIndia(){
ApplicationContext context=new ClassPathXmlApplicationContext("country.xml");
return context.getBean("india",Country.class);
}
}