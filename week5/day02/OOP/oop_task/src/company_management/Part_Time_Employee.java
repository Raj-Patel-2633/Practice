package company_management;

public class Part_Time_Employee extends Employee {
    private int hours;
    private double rate;

    public Part_Time_Employee(int emp_id, String emp_name, int hours, double rate) {
        super(emp_id, emp_name);
        this.hours = hours;
        this.rate = rate;
    }

    public double calculate_salary() {
        return hours * rate;
    }
}
