import java.util.Base64;
import org.springframework.web.bind.annotation.*;

@RestController
public class AuthenticationController{

@GetMapping("/authenticate")
public String authenticate(@RequestHeader("Authorization") String header){

String token=header.substring(6).trim();
String credentials=new String(Base64.getDecoder().decode(token));

return credentials;

}

}