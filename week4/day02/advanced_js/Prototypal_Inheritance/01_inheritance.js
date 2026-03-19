class A{
    funinsideA(){
       return "This is inside A";
    }
};

class B{
    funinsideB(){
        return "This is inside B"
    }
};



const obj1=new B();
obj1.__proto__=A.prototype;
console.log(obj1.funinsideA())
