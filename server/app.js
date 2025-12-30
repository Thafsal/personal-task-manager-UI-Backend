
const express=require("express");
const cors=require("cors");
require("dotenv").config();
const mongoose=require("mongoose");

mongoose.connect(process.env.MONGO_URI).then(()=>console.log("MongoDB Connected"));

const app=express();
app.use(cors());
app.use(express.json());

app.use("/api/auth",require("./routes/authRoutes"));
app.use("/api/tasks",require("./routes/taskRoutes"));

app.listen(5000,()=>console.log("Server running"));
