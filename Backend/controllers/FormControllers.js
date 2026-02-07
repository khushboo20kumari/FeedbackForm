const Feedback=require("../models/Feedback.js");
function CreateFeetback(req, res) {
    Feedback.create(req.body)
        .then((data) => {
            res.status(201).json(data);
        })
        .catch((error) => {
            res.status(500).json({
                message: "Error creating movie data",
                error: error.message
            });
        });
}
function GetAllFeetback(req,res){
    Feedback.find()
    .then((data)=>{
        res.status(200).json(data);
    })
    .catch((error)=>{
        res.status(500).json({
            message:"Error fetching movie data",
            error:error.message
        });
    });
}
module.exports={CreateFeetback,GetAllFeetback};
