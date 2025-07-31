import User from "../models/userModel.js";
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

export const signUp=async(req,res)=>{
    try {

        const {userName,fullName,email,password}=req.body;
        const user=await User.findOne({email})

        if(user){
           return res.status(400).json({message:"user already exists"})
        }

        const salt=await bcrypt.genSalt(10)
        const hashedPassword=await bcrypt.hash(password,salt)

        const newUser= new User({
            fullName,
            userName,
            email,
            password:hashedPassword
        })

        await newUser.save()

        const token=jwt.sign({id:newUser._id},process.env.JWT_SECRET,{expiresIn:"7d"})

        res.cookie('token',token,{
            httpOnly:true,
            secure:process.env.NODE_ENV==='production',
            sameSite:'strict',
            maxAge:7*24*60*60*1000

        })
        res.status(201).json({message:'user added successfully',
            user:{
                id:newUser._id,
                fullName:newUser.fullName,
                userName:newUser.userName,
                email:newUser.email,
                isAdmin:newUser.isAdmin
            }
        })

        
    } catch (error) {
        console.log(error.message)
        res.status(500).json({message:'signup failed'})
        
    }

}

export const signIn=async(req,res)=>{
    try {
        const {email,password}=req.body;
        const user=await User.findOne({email})
        
        if(!user){
           return res.status(400).json({error:'invalid email or password'})
        }

        const isMatch=await bcrypt.compare(password,user.password)

        if(!isMatch){
           return res.status(400).json({error:"invalid email or password"})
        }

        const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"7d"})

        res.cookie('token',token,{
            httpOnly:true,
            secure:process.env.NODE_ENV==='production',
            sameSite:'strict',
            maxAge:7*24*60*60*1000

        })

        res.status(200).json({message:"signin successfull", 
            user:{
                userName:user.userName,
                fullName:user.fullName,
                email:user.email,
                isAdmin:user.isAdmin
            }
        })


        
    } catch (error) {
        console.log(error.message)
        res.status(500).json({error:'signin failed'})
        
    }
}

export const logout=async(req,res)=>{
    try {
        res.clearCookie('token',{
            httpOnly:true,
            samiSite:"strict",
            secure:process.env.NODE_ENV==='production'
        })

        res.status(200).json({message:'logout successfull'})
        
    } catch (error) {
        console.log(error.message)
        res.status(500).json({error:'logout failed'})
        
    }
}