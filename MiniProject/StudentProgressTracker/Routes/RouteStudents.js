// const {}quire("../Controllers/StudentsCon");
const { AddStudents ,GetAllStudents }=require("../Controllers/StudentsCon.js");
function RouteStudents(app){
    app.post("/add-student",AddStudents);
    app.get("/students",GetAllStudents);
}
module.exports=RouteStudents;
