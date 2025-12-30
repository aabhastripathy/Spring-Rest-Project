package employee.project.repo;

import org.springframework.data.jpa.repository.JpaRepository;

import employee.project.entity.Employee;

public interface EmployeeRepository extends JpaRepository<Employee, String>{

}
