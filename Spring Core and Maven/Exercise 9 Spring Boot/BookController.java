import org.springframework.web.bind.annotation.*;
import java.util.*;
@RestController
public class BookController{
@GetMapping("/books")
public List<String> getBooks(){
return Arrays.asList("Java","Spring");
}
}