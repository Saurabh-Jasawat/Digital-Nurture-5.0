import java.util.*;
import java.util.Base64;
import org.springframework.web.bind.annotation.*;

@RestController
public class AuthenticationController{

@GetMapping("/authenticate")
public Map<String,String> authenticate(@RequestHeader("Authorization") String header){

String value=header.substring(6).trim();
String credentials=new String(Base64.getDecoder().decode(value));

String username=credentials.split(":")[0];

JwtUtil jwtUtil=new JwtUtil();

Map<String,String> map=new HashMap<>();
map.put("token",jwtUtil.generateToken(username));

return map;

}

}