const bcrypt = require("bcryptjs");
const saltRounds = 10;
const jwt = require("jsonwebtoken");
const User = require("../models/User");


require("dotenv").config();
// signUp route handler

exports.signup = async (req, res) => {
    try {
        //get Data from request body
        const { name, email, password, role } = req.body;

        // Check if the user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ success: false, message: "User already exists" });
        }

        // Hash/secure the password
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // Create a new user
        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            role,
        });

        await newUser.save();

        res.status(201).json({ success: true, message: "User created successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// login 
exports.login = async (req, res) => {
    try {
        // data fetch 
        const {
            email, password

        } = req.body;
        //validation on email and password
        if (!mail || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide both email and password",
            });

        }

        // check for registeres user
        const user = await User.findOne({ email });
        //if not a registered user
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'User not found. Please sign up first',
            });
        }


        const payload = {
            email: user.email,
            id: user._id,
            role: user.role,
        }
        //verify password
        if (await bcrypt.compare(password, user.password)) {
            // generate token
            const token = jwt.sign(payload,
                process.env.JWT_SECRET,
                {
                    expiresIn: "2h",
                }

            );
            user = user.toObject();
            user.token = token;
            user.password = undefined;
            // send response
            const options = {
                expires: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
                httpOnly: true,

            }
            res.cookie("token", token, options).status(200).json({
                success: true,
                message: "Login successful",
                user,
            });


        } else {
            // pass not match
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials',
            });
        }
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: 'Server error',
        });
    }
}