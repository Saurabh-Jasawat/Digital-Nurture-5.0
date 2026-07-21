import org.springframework.web.bind.annotation.*;

@RestController
public class AuthenticationController{

@GetMapping("/authenticate")
public String authenticate(){
return "Authentication Service";
}

}