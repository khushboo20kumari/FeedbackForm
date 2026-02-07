const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const Feedback= require("./Config/db.js");
const feedbackRoutes = require("./routes/feedbackRoutes.js");
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
feedbackRoutes(app);
Feedback();
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});



