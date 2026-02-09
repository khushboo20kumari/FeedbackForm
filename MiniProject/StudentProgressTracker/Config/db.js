const mongoose=require("mongoose");
function StudentsProgressTrackerDB(){
    mongoose.connect(process.env.MONGO_URI,{
    })
    .then(() => {
        console.log("MongoDB connected successfully");
    })
    .catch((err) => {
        console.error("MongoDB connection error:", err);
    }); 
}
module.exports=StudentsProgressTrackerDB;
