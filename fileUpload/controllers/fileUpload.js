const File = require("../models/File").File;
const cloudinary = require("../config/cloudinary").cloudinary;

/// local file handler 

exports.localFileUpload = async (req, res) => {

    try {

        // fetch file
        const file = req.files.file;
        let path = __dirname + "/files/" + Date.now() + `.${file.name.split('.')[1]}`;
        file.mv(path, (err) => {
            if (err) {
                console.error("Error moving file:", err);
                return res.status(500).json({ message: "Error uploading file" });
            }
        });

        res.json({
            success: true,
            message: "local File uploaded successfully",

        });
    }
    catch (error) {
        console.error("Error uploading file:", error);
        return res.status(500).json({ message: "Error uploading file" });
    }

}

function isFileTypeSupported(type, supportedTypes) {
    return supportedTypes.includes(type);
}

async function uploadToCloudinary(file, folder, quality) {
    const options = { folder };

    if (quality) {
        options.quality = quality;
    }

    options.resource_type = "auto"; // Set resource type to auto for videos



    return await cloudinary.uploader.upload(file.tempFilePath, options);


}


// image upload handler

exports.imageUpload = async (req, res) => {
    try {
        const { name, tags, email } = req.body;
        console.log(name, tags, email);

        const file = req.files.imageFile;


        // valIdation

        const supportedTypes = ["jpg", "jpeg", "png", "gif"];
        const fileType = file.name.split('.')[1].toLowerCase();
        if (!isFileTypeSupported(fileType, supportedTypes)) {
            return res.status(400).json({ success: false, message: "Unsupported file type" });
        }

        // upload to cloudinary

        const response = await uploadToCloudinary(file, "Codehelp");
        // save entry in db
        const fileData = await File.create({
            name,
            tags,
            email,
            imageUrl: response.secure_url,
        });

        res.json({
            success: true,
            imageUrl: response.secure_url,
            message: "Image uploaded successfully",

        });

    }
    catch (error) {
        console.error("Error uploading image:", error);
        return res.status(500).json({ success: false, message: "Error uploading image" });
    }
}


// video upload handler

exports.videoUpload = async (req, res) => {
    try {
        const { name, tags, email } = req.body;
        console.log(name, tags, email);


        const file = req.files.videoFile;
        // valIdation

        const supportedTypes = ["mp4", "avi", "mov", "mkv"];
        const fileType = file.name.split('.')[1].toLowerCase();

        if (!isFileTypeSupported(fileType, supportedTypes)) {
            return res.status(400).json({ success: false, message: "Unsupported file type" });
        }

        //  file format supported, proceed with upload to cloudinary
        const response = await uploadToCloudinary(file, "Codehelp");

        const fileData = await File.create({
            name,
            tags,
            email,
            videoUrl: response.secure_url,
        });
        res.json({
            success: true,
            videoUrl: response.secure_url,
            message: "Video uploaded successfully",

        });


    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: "Something went wrong",
        })
    }
}

// imageSizeReducer
exports.imageSizeReducer = async (req, res) => {
    try {
        const { name, tags, email } = req.body;
        console.log(name, tags, email);

        const file = req.files.imageFile;


        // valIdation

        const supportedTypes = ["jpg", "jpeg", "png", "gif"];
        const fileType = file.name.split('.')[1].toLowerCase();


        if (!isFileTypeSupported(fileType, supportedTypes)) {
            return res.status(400).json({ success: false, message: "Unsupported file type" });
        }

        // upload to cloudinary

        const response = await uploadToCloudinary(file, "Codehelp", 50);
        // save entry in db
        const fileData = await File.create({
            name,
            tags,
            email,
            imageUrl: response.secure_url,
        });

        res.json({
            success: true,
            imageUrl: response.secure_url,
            message: "Image uploaded successfully",

        });

    }
    catch (error) {
        console.error("Error uploading image:", error);
        return res.status(500).json({ success: false, message: "Error uploading image" });
    }
}


