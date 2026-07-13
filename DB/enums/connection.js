import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.DB_URI);
    console.log("DB connected successfully ");
  } catch (error) {
    console.error("DB connection failed ", error);
    process.exit(1);
  }
};

export default connectDB;
