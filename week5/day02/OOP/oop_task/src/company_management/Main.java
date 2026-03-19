package company_management;

import java.util.ArrayList;
import java.util.List;

public class Main {
    /**
     * @param args
     */    
    // Mind Map    
    // A Deparment exists independently
    // An Employee belongs to one department
    // So the employee should store a reference to a deparment


   // So in terms of cod
    // We Create Departments
    // We Create Employees
    // We Assign Employees to Departments using a method
    // And then we dispay all the employees
    


    public static void main(String[] args) {
        List<Employee> employees = new ArrayList<>();
        List<Department> departments = new ArrayList<>();

        Department HR_dept = new Department(1, "HR");
        Department Python_dept = new Department(2, "Python");
        Department AI_dept = new Department(3, "AI");
        Department ML_dept = new Department(4, "ML");
   
        departments.add(HR_dept);
        departments.add(Python_dept);
        departments.add(AI_dept);
        departments.add(ML_dept);

        Employee emp1 = new Full_Time_Employee(1, "Raj", 50000);
        Employee emp2 = new Part_Time_Employee(2, "Smit", 5, 2000);
        Employee emp3 = new Full_Time_Employee(3, "Vivek", 100000);
        Employee emp4 = new Full_Time_Employee(4, "Abhay", 20000);
        Employee emp5 = new Part_Time_Employee(5, "Sahil", 10, 1000);
        Employee emp6 = new Part_Time_Employee(6, "Meet", 5, 500);

        employees.add(emp1);
        employees.add(emp2);
        employees.add(emp3);
        employees.add(emp4);
        employees.add(emp5);
        employees.add(emp6);

        emp1.assign_department(HR_dept);
        emp2.assign_department(Python_dept);
        emp3.assign_department(AI_dept); 
        emp4.assign_department(ML_dept);
        emp5.assign_department(AI_dept);
        emp6.assign_department(ML_dept);

        
        for (Employee e : employees) {
            e.display();
        } 
    }
}
