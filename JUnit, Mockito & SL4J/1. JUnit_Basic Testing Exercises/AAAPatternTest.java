import org.junit.*;
import static org.junit.Assert.*;
public class AAAPatternTest{
Calculator calculator;
@Before
public void setUp(){
calculator=new Calculator();
}
@Test
public void testAdd(){
int a=15;
int b=10;
int result=calculator.add(a,b);
assertEquals(25,result);
}
@After
public void tearDown(){
System.out.println("Test Completed");
}
}