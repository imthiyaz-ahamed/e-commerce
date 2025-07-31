import mongoose from "mongoose";

const productSchema=mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    brand:{
        type:String,
        required:true,
        tri:true
    },
    size:{
        type:[Number],
        required:true

    },
    color:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    stock:{
        type:Number,
        default:0
    },
    description:{
        type:String,
        default:""
    },
    image:{
        type:String,
        required:true,
    },
    offer:{
        type:Number,
        default:0
    },
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    category:{
        type:String,
        enum:['Kids','Gents','Ladies'], 
        required:true
    }
},{timestamps:true})

const Slipper=mongoose.model("Slipper",productSchema)

export default Slipper;