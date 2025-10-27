let express = require("express");
var mongoose = require("mongoose");


const enquiryRoutes = require("./APP/routes/web/enquiryRoutes");
require("dotenv").config();

//connect to mongoDb

let app = express();

app.use(express.json());

app.use("/web/api/enquiry",enquiryRoutes)
 //http://localhost:8000/web/api/enquiry/enquiry-insert

mongoose.connect(process.env.DBUrl).then(() => {
  console.log("Connected to MongoDB");
  app.listen(process.env.PORT, () => {
    console.log(
      `server is running on address http://localhost:${process.env.PORT}`
    );
  });
});
