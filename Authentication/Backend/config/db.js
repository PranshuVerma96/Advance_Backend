import mongoose from "mongoose";

const connectDB = async ()=>{
  try {
    await mongoose.connect(process.env.MONGODB_URL)
    console.log("Db Connected successfully");
    
  } catch (error) {

    console.log("db error " , error.message);
    
  }
}

export default connectDB;