import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const user_schema=new mongoose.Schema({
    name:String,
    email:String,
    password:String, 
    role:{
        type:String,
        enum:["user","admin"],
        default:"user",
    },
    is_verified:{
        type:Boolean,
        default:false,
    },
    verification_token:{
        type:String,
        default:"",
    },
    reset_password_token:{
       type:String,
       default:"", 
    },
    reset_password_expires:{
        type:Date,
    }
},{
    timestamps:true
}); 

user_schema.pre("save",async function(next){
    if(this.isModified("password")){
        this.password= await bcrypt.hash(this.password,10);
    }
    // next();
})

const User=mongoose.model("User",user_schema);

export default User;