import User from "../models/userModel.js";
import jwt from 'jsonwebtoken'

export const protectRoute=async(req,res,next)=>{
    try {
        const token=req.cookies.token;
        if(!token){
            return res.status(401).json({error:'not authorized no token'})
        }

        const decoded=jwt.verify(token,process.env.JWT_SECRET)

        req.user=await User.findById(decoded.id).select("-password")
        next()
        
    } catch (error) {
        console.log(error.message)
        res.status(500).json({error:'not authorized token failed'})
        
    }
}
