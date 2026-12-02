// auth \

const jwt = require("jsonwebtoken");
require("dotenv").config();


exports.auth = (req, res, next) => {

    try {
        // Get the token from the request header
        const token = req.body.token || req.cookies.token || req.headers["authorization"];
        if (!token) {
            return res.status(401).json({ success: false, message: "Access denied. No token provided." });
        }

        //  verify the token
        try {
            const decode = jwt.verify(token, process.env.JWT_SECRET);
            req.user = decode;

        } catch (error) {
            return res.status(401).json({ success: false, message: "Invalid token." });
        }
        next();
    }

    catch (error) {
        return res.status(401).json({ success: false, message: "Invalid token." });
    }
}

exports.isStudent = (req, res, next) => {
    try {
        if (req.user.role !== "student") {
            return res.status(401).json({ success: false, message: "Access denied. You are not a student." });
            
        }
        next();
    } catch (error) {
        return res.status(500).json({ success: false, message: "Access denied. You are not a student." });
    }
}


exports.isAdmin= (req, res, next) => {
    try {
        if (req.user.role !== "Admin") {
            return res.status(401).json({ success: false, message: "Access denied. You are not an admin." });
            
        }
        next();
    } catch (error) {
        return res.status(500).json({ success: false, message: "Access denied. You are not an admin." });
    }
} 