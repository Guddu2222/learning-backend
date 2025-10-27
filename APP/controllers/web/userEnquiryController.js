const enquiryModel =require("../../models/enquiry.model");
let enquiryInsert=(req, res) => {
  let { sName, sEmail, sPhone, sMessage } = req.body;
  let enquiry = new enquiryModel({
    name: sName,
    email: sEmail,
    phone: sPhone,
    message: sMessage,
  });
  enquiry
    .save()
    .then(() => {
      res.send({ status: 1, message: "Enquiry saved successfully" });
    })
    .catch((err) => {
      res.send({
        status: 0,
        message: "Error while saving enquiry",
        error: err,
      });
    });
}
let enquiryList=async (req, res) => {
  let enquiryList = await enquiryModel.find();
  res
    .status(200)
    .json({ status: 1, message: "Enquiry list ", data: enquiryList });
}
let enquirydelete=async (req, res) => {
  let enquiryId = req.params.id; //here we get dynamic parameter(id ) form user in client side
  let deletedEnquiry = await enquiryModel.deleteOne({ _id: enquiryId });
  res.send({
    status: 1,
    message: "Enquiry deleted successfully  ",
    id: enquiryId,
    delRes: deletedEnquiry,
  });
}
let enquiryupdate=async (req, res) => {
  let enquiryId = req.params.id;
  let { sName, sEmail, sPhone, sMessage } = req.body;
  let updateObj = {
    name: sName,
    email: sEmail,
    phone: sPhone,
    message: sMessage,
  };
  let updateRes = await enquiryModel.updateone({ _id: enquiryId }, updateObj);
  res.send({
    status: 1,
    message: "Enquiry Update successfully  ",
    updateRes
  });
}
module.exports={enquiryInsert,enquiryList,enquirydelete,enquiryupdate}