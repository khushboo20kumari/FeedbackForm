const studnetsProgress=require("../Modules/studentsModule.js");
function AddStudents(req,res){
    studnetsProgress.create(req.body)
        .then((data) => {
            res.status(201).json(data);
        })
        .catch((error) => {
            res.status(500).json({
                message: "Error creating student data",
            });
        });
}       
function GetAllStudents(req,res){
    studnetsProgress.find()
    .then((data)=>{
        res.status(200).json(data);
    })
    .catch((error)=>{
        res.status(500).json({
            message:"Error fetching student data",
        });
    });
}
module.exports={AddStudents, GetAllStudents};


// studentsModule.js