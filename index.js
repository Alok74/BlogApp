const express = require('express');
const app = express();

require("dotenv").config();
const PORT = process.env.PORT || 4000;
 
app.use(express.json());
const blog=require("./routes/blogs")
app.use('/api/v1',blog);
app.get("/",(req,res)=>{
    res.send("<h1>This is a Homepage </h1>");
})

const dbConnect = require("./config/database");
dbConnect();

app.listen(PORT,(req,res)=>{
    console.log(`Server is running at ${PORT}`)
})
module.exports=app;