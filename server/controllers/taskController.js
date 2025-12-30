
const Task=require("../models/Task");
exports.getTasks=async(req,res)=>res.json(await Task.find({user:req.user.id}));
exports.addTask=async(req,res)=>res.json(await new Task({title:req.body.title,user:req.user.id}).save());
exports.updateTask=async(req,res)=>res.json(await Task.findByIdAndUpdate(req.params.id,req.body,{new:true}));
exports.deleteTask=async(req,res)=>{await Task.findByIdAndDelete(req.params.id);res.json({message:"Deleted"});};
