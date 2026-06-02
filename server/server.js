const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const authRoutes = require("./routes/authRoutes");
const postRoutes = require("./routes/postRoutes");
const commentRoutes = require("./routes/commentRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/comments", commentRoutes);
mongoose.connect(process.env.MONGO_URI)
.then(()=>{
 console.log("MongoDB Connected");
});

app.get("/",(req,res)=>{
 res.send("API Running");
});

app.listen(5000,()=>{
 console.log("Server Started");
});
