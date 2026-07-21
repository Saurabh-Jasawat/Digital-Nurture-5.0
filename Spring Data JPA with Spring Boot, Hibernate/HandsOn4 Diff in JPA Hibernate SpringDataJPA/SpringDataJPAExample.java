@Service
public class EmployeeService{

@Autowired
EmployeeRepository repository;

@Transactional
public void addEmployee(Employee employee){
repository.save(employee);
}

}
