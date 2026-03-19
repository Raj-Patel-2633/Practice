package company_management;

public class Department {
    private int dept_id;
    private String dept_name;

    public Department(int dept_id,String dept_name){
        this.dept_id=dept_id;
        this.dept_name=dept_name;
    }
    public String get_dept_name(){
        return dept_name;
    }
    public int get_dept_id(){
        return dept_id;
    } 
}
