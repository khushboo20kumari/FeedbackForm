const express=require("express");
const dotenv=require("dotenv");
const cors=require("cors");
const studentsProgress=require("./Config/db.js");
const RouteStudents=require("./Routes/RouteStudents.js");
dotenv.config();
const app=express();
app.use(cors());
app.use(express.json());
studentsProgress();
RouteStudents(app);
const PORT=process.env.PORT || 5000;
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})