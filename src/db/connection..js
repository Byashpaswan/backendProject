const Mongoose =require('mongoose');
// import Mongoose from "mongoose";

const connectDB = async () => {
  try {
    await Mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/project_mgmt");
    
    console.log(` MongoDB connected: ${Mongoose.connection.host}`);
  } catch (error) {
    console.error(" DB connection failed", error);
    process.exit(1);
  }
};

module.exports= connectDB;
