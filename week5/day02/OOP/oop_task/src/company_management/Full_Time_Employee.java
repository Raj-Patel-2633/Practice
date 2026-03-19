package company_management;

public class Full_Time_Employee extends Employee{
    private double salary;

    public Full_Time_Employee(int emp_id,String emp_name,double salary){
        super(emp_id,emp_name);
        this.salary=salary;
    }

    public double calculate_salary(){
        return salary;
    }
}
