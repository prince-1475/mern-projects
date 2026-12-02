const express = require("express");
const router = express.Router();

// const { imageUpload, videoUpload, imageReducerUpload, localFileUpload } = require("../controllers/FileUploadController");

 const { localFileUpload,imageUpload , videoUpload,imageSizeReducer} = require("../controllers/fileUpload");

// api routes
// router.post("/imageUpload", imageUpload);
// router.post("/videoUpload", videoUpload);
router.post("/localFileUpload", localFileUpload);
router.post("/imageUpload", imageUpload);
router.post("/videoUpload", videoUpload);
router.post("/imageSizeReducer", imageSizeReducer);

module.exports = router;