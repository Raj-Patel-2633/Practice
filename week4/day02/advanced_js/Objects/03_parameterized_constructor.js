class obj{
    name;
    lname;
    age;
    is_developer;
    constructor(pehlaname,aakhriname){
        this.fname=pehlaname;
        this.lname=aakhriname;
    }

}

const obj1=new obj("Raj","Patel");
console.log(obj1);
console.log(obj1.fname);
console.log(obj1.lname);
console.log(obj1.age);
console.log(obj1.is_developer);