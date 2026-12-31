import mongoose from "mongoose";
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("Db Connected");
  } catch (error) {
    console.log(error, "db error");
  };
};

export default connectDB;
