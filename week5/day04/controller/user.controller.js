// import { userInfo } from 'os';
import User from '../models/User.model.js';
import crypto from 'crypto';
import nodemailer from 'nodemailer';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
  

const registerUser= async(req,res)=>{
    // get data
    // validate data
    // check if user already exists
    // create a user in the database
    // create a verification token
    // save token in database
    // send token as an email to user
    // send success to user 
    const {name,email,password}=req.body;
    

    if(!name || !email || !password){
       return  res.status(400).json({
            message:"All Fields are required"
        });
    }

    // console.log(email);
    try{
        
        const existing_user=await User.findOne({email});

        if(existing_user){
            return res.status(400).json({
                message:"User Already Exists"
            })
        } 
        // console.log("Reached till here");

        const new_user=await User.create({
                name,
                password,
                email
         });

        if(!new_user){
            res.status(400).json({
                message:"User not registered"
            })
        }

        const token=crypto.randomBytes(32).toString("hex");
        new_user.verification_token=token;
    
        await new_user.save();


        const transporter = nodemailer.createTransport({
            host: process.env.MAILTRAP_HOST,
            port: process.env.MAILTRAP_PORT,
            secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
            auth: {
                user: process.env.MAILTRAP_USERNAME,
                pass: process.env.MAILTRAP_PASSWORD,
            },
            });
        
            const mail_options={
                from: process.env.MAILTRAP_SENDERMAIL, // sender address
                to: new_user.email, // list of recipients
                subject: "Verify your email", // subject line
                text: `Please click on the following link : ${process.env.BASE_LINK}/api/v1/users/verify/${token}` // plain text body
                 // HTML body
            };

          await transporter.sendMail(mail_options);

          res.status(201).json({
            message:"User Registered Successfully",
            success:true
          })
    } catch(e){
         res.status(404).json({
            message:"Something is wrong in the try block please check"
         });

         console.log(e);
    }



}

const verifyUser=async(req,res)=>{
    // get token from url
    // validate
    // find user based on token
    // if not
    // set isverified field to true
    // remove verification token
    // save the user
    // return respone

    const {token}=req.params;
    if(!token){
        return res.status(400).json({
            message:"Token not found",
            success:false
        })
    }
    const user=await User.findOne({verification_token:token});
    if(!user){
        return res.status(400).json({
            message:"User not found in DB. Invalid Token",
            success:false
        })
    }

    user.is_verified=true;

    user.verification_token=undefined;

    await user.save();

    return res.status(200).json({
        message:"User Verified Successfully",
        sucess:true
    });
}

const login=async(req,res)=>{
    // This controller implements login funtionality 
    const {email,password}=req.body;
    if(!email || !password){
        return res.status(400).json({
            message:"Please enter email and login"
        })
    }
    try{
       const user = await User.findOne({email});
         
       if(!user){
        return res.status(400).json({
            message:"Cannot find user in the database",
            success:false
        })
       };
       console.log(user)
    

      const ismatched= await bcrypt.compare(password,user.password);
    //   console.log("Reached till here");
    

      if(!ismatched){
        return res.status(400).json({
            message:"Incorrect Password. Please enter it again",
            success:false
        })
      }


      // jwt.({payload}, )
      const token= jwt.sign({
        id:user._id,
        role:user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRY
      });

      const cookie_options={
        httpOnly:true,
        secure:true,
        maxAge: 24*60*60*1000
      }
      res.cookie("token",token,cookie_options);

      res.status(200).json({
        success:true,
        message:"Login Successful",
        token,
        user:{
            id:user._id,
            name:user.name,
            role:user.role,
        }
      });

      

    } catch(err){
        res.status(400).json({
            message:"Some error occured in try block, please check again",
            status:false
        });
    }
}

const getProfile=async(req,res)=>{
    try{
        const data=req.user;
        console.log("Reached at Profile Level",data);
       const user  = await User.findOne({_id:req.user.id}).select("-password");
       console.log(user);
       if(!user){
        return res.status(400).json({
            success:false,
            message:"User not Found",
        });
       }

       return res.status(200).json({
        success:true,
        user:user,
       })
       console.log("Finished");

         
    } catch(err){
        return res.status(501).json({
            message:"Some error occured in try block. Please check",
            success:false
        });
    }
     
}

const logoutUser=async(req,res)=>{

}

const forgotPassword=async(req,res)=>{

}

const resetPassword=async(req,res)=>{

}

 

 
export {registerUser,verifyUser,login,getProfile,logoutUser,forgotPassword,resetPassword};