import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const MONGODB_URL = process.env.MONGODB_LOCAL_URL;

export const dbConnection = async (req, res) => {
  try {
    await mongoose.connect(MONGODB_URL);
    console.log("DB is connected");
  } catch (error) {
    console.log("Db is not connected", error);
  }
};
