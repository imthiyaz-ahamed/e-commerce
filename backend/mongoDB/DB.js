import mongoose from "mongoose";



const DB=()=>{
    try {
        mongoose.connect(process.env.MONGO_URL)
        console.log('mongoDB connected')
        
    } catch (error) {
        console.log(error.message)
        
    }
}


export default DB;