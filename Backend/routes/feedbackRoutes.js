const { CreateFeetback, GetAllFeetback } = require("../controllers/FormControllers.js");
function feedbackRoutes(app) {
    app.post("/feedback", CreateFeetback);
    app.get("/AllFeedback", GetAllFeetback);
}
module.exports = feedbackRoutes;