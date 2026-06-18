import mongoose from "mongoose";


export const connectDB = async() =>{
    mongoose.connect(process.env.MONGO_URI,{
        dbName:"Project_management"
    })
    .then(()=>{
        console.log("Connected to Database.");
    })
    .catch((err)=>{
        console.log("Database connection failed",err);
    });
};