
const Mongoose = require('mongoose');
const mongodbObjectId=Mongoose.Types.ObjectId;
const userModel = require('../../db/user/user');
const Response=require('../../helper/Response');
const User=require('../../db/user/user');
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


exports.getUser=async(req,res)=>{
   try {
    if (!req.userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const user = await User.findById(req.userId).select("-password"); // exclude password

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      message: "User fetched successfully",
      user,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Could not fetch user",
      error: error.message,
    });
  }


}


exports.register=async(req,res)=>{
  try {
    console.log("Registering user:", req.body);
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters long" });
    }

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "Email already registered" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({ email, password: hashedPassword });

    // Sign JWT
    const token = signToken(user._id);

    return res.status(201).json({
      message: "User registered successfully",
      user: { id: user._id, email: user.email },
      token,
    });
  } catch (error) {
    return res.status(500).json({ message: "Registration failed", error: error.message });
  }
}

exports.login=async(req,res)=>{

     try {
      console.log("Logging in user:", req.body);
      const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    // Find user
    const user = await User.findByEmail({ email: email });
    console.log("Found user:", user);
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    

    // Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    console.log("Password match:", isMatch);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    console.log("User authent:", user._id);
    // Sign JWT
    // const token = jwt.sign({user._id.toString()}, process.env.JWT_SECRET, {expiresIn:process.env.JWT_EXPIRES_IN})  // 1 day expiration ;
    const token = jwt.sign(
      { id: user._id }, 
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "2h" } // fallback if env missing
    );


    console.log("Generated token:", token);
    return res.status(200).json({
      message: "Login successful",
      user: { id: user._id, email: user.email },
      token,
    });
  } catch (error) {
    return res.status(500).json({ message: "Login failed", error: error.message });
  }

}