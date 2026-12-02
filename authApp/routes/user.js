const express = require("express");
const router = express.Router();


const { login, signup } = require("../controllers/Auth");
const { auth, isStudent,isAdmin } = require("../middlewares/auth");

router.post("/login", login);
router.post("/signup", signup);
// Protectec routes 
 // testing route no any use  sinngle middleware
router.get("/test", auth, (req, res) => {
    res.json({
        success: true,
        message: "Welcome to the protected route",
    });
})

router.get("/student", auth, isStudent, (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome, Student!",
    });
})

router.get("/admin", auth, isAdmin, (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome, Admin!",
    });
})


module.exports = router; 