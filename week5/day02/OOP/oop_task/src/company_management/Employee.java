package company_management;

public abstract class Employee {
    private int emp_id;   
    private String emp_name;
    private Department department;

    public Employee(int emp_id,String emp_name){
        this.emp_id=emp_id;
        this.emp_name=emp_name;
    } 
 
    public void assign_department(Department department){
        this.department=department;
    }

    public int get_emp_id(){
        return emp_id;
    }
    public String get_emp_name(){
        return emp_name;
    }
    public Department get_department(){
        return department;
    }

    public abstract double calculate_salary(); 

    public void display(){
        // Here we pressume that nothing is null
        System.out.println("Employee ID: "+ get_emp_id() + ", Employee Name : "+ get_emp_name()+ ", Department: "+ department.get_dept_name() +", Salary: "+  calculate_salary());
    }
}
 