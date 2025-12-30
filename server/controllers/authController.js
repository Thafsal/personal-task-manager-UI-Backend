
const User=require("../models/User");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");
exports.register=async(req,res)=>{
 const h=await bcrypt.hash(req.body.password,10);
 await new User({email:req.body.email,password:h}).save();
 res.json({message:"Registered"});
};
exports.login=async(req,res)=>{
 const u=await User.findOne({email:req.body.email});
 if(!u) return res.status(400).json({message:"User not found"});
 const ok=await bcrypt.compare(req.body.password,u.password);
 if(!ok) return res.status(400).json({message:"Invalid"});
 res.json({token:jwt.sign({id:u._id},process.env.JWT_SECRET)});
};
