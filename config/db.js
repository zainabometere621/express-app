import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export const connectDB = async () => {
    
    
    // establishing the mongoose connection

    await mongoose.connect(process.env.MONGODB_URI).then(()=>{
        console.log("Database Connected")
    })



}