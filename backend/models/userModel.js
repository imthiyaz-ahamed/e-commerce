 import mongoose from 'mongoose'

 const UserSchema= new mongoose.Schema({
    fullname:{
        type:String,
        required:true,
        trim:true
    },
    username:{
        type:String,
        required:true,
        trim:true,
        unique:true,
        lowercase:true

    },
    email:{
        type:String,
        required:true,
        trim:true,
        unique:true,
        lowercase:true
    },
    password:{
        type:String,
        required:true,
        minlength:true
    },
    isAdmin:{
        type:Boolean,
        default:false
    }
 },{timestamps:true})

 const User=mongoose.model('User',UserSchema)

 export default User;