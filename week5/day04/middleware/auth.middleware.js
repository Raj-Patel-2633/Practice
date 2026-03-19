import jwt from 'jsonwebtoken';
import cookieParser from 'cookie-parser';
export const isLoggedIn=async(req,res,next)=>{
    // Get token from cookie
    // Check if you obtained the cookie
    // Extract the data from token
    try{
        console.log(req.cookies);
        let token=req.cookies?.token
        console.log("Token Found :", token?"Yes":"No");
        if(!token){
            console.log("No Token");
            return res.status(401).json({
                success:false,
                message: "Authentication Failed"
            })
        }

        const decoded_data=jwt.verify(token,process.env.JWT_SECRET);
        console.log("Decoded data",decoded_data);
        req.user=decoded_data;
        console.log("Reached till here 1");
        // next();
        // console.log("Reached till here 2");

    } catch(error){
        console.log("Auth Middleware Failure");
        return res.status(500).json({
            success:false,
            message:"Internal Server Error"
        })
    }
    next();
}