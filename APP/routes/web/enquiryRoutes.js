let express=require('express')
let enquiryRoutes=express.Router();
const { enquiryInsert, enquiryList, enquirydelete, enquiryupdate } = require("../../controllers/web/userEnquiryController");
enquiryRoutes.post("/enquiry-insert", enquiryInsert);
enquiryRoutes.get("/enquiry-list",enquiryList );
enquiryRoutes.delete("/enquiry-delete/:id",enquirydelete );
enquiryRoutes.put("/enquiry-update/:id", enquiryupdate); 
module.exports=enquiryRoutes;