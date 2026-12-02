const mongoose = require("mongoose");
const nodemailer = require("nodemailer");


const fileSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    imageUrl: {
        type: String,
        required: true,
    },
    tags: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    }
});


// post middleware 
fileSchema.post("save", async function (doc) {
    try {
        // transporter
        let transporter = nodemailer.createTransport({
            host: process.env.MAIL_HOST,
            auth: {
                user: process.env.MAIL_USER,
                user: process.env.PASS,
            },
        });
        // send mail 
        let info = await transporter.sendMail({
            form: `CodeHelp- by Prince`,
                to: `doc.email`,
            subject:"New File Uploaded on cloudinary",
            html:`<h2>Hello Jee </h2> <p> File Uploaded View here <a href="${doc.imageUrl}">${doc.imageUrl}</a></p>`,
            
        })
    } catch (error) {
        console.error("Error sending email:", error);
        return res.status(500).json({ success: false, message: "Error sending email" });
    }
});


exports.File = mongoose.model("File", fileSchema);
module.exports = { File };