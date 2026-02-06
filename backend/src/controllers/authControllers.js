import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import User from "../models/authModel.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createUser = asyncHandler(async (req, res) => {
  const { fullName, email, password, role } = req.body;
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ApiError(203, "User already exists.");
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const user = await User.create({
    fullName,
    email,
    password: hashedPassword,
  });

  // Send response (exclude password)
  res.json({
    success: true,
    message: "User registered successfully",
    user: {
      fullName: user.fullName,
      email: user.email,
    },
  });
});

// User login
export const userLogin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    throw new ApiError(401, "Invalid email credentials");
  }

  // check password
  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw new ApiError(401, "Invalid credentials");
  }

  const token = jwt.sign(
    { id: user._id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "7d" },
  );

  res.cookie("access_token", token, {
    httpOnly: true,
    secure: false, // only for local dev, set true in production
    sameSite: "lax", // more forgiving than "strict" for dev
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.json({
    success: true,
    message: "Login successfully",
    user: {
      id: user._id,
      fullName: user.fullName,
      email: user.email,
    },
    token,
  });
});
