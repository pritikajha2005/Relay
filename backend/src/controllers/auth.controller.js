const User = require("../models/user.model");
const bcrypt = require("bcryptjs")
const generateToken = require("../lib/utils");
const sendWelcomeEmail = require("../lib/sendEmail");

const signup = async (req, res) => {
    try{
        const {fullName, email, password} = req.body;

       if (!fullName || !email || !password || typeof email !== "string" || typeof fullName !== "string" ||
         typeof password !== "string"){
            return res.status(400).json({
                message: "All fields are required"
            });
        }
        

        const normalizedEmail = email.trim().toLowerCase()
        const normalizedName = fullName.trim();


       if (!normalizedName){
            return res.status(400).json({
                message: "Full name is required"
            });
       }

        if (password.length < 6){
            return res.status(400).json({
                message: "Password must be atleast 6 characters"
            });
        }

        const emailRegex = new RegExp("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$");

        if (!emailRegex.test(normalizedEmail)){
            return res.status(400).json({
                message: "Send a valid email"
            });
        }

        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if(existingUser){
            return res.status(400).json({
                message: "User already exists"
            });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = await User.create({
            fullName: fullName.trim(),
            email: normalizedEmail,
            password: hashedPassword
        });

        generateToken(newUser._id, res);

        sendWelcomeEmail(newUser.email, newUser.fullName);

        res.status(201).json({
            message: "User created successfully",
            user: {
                id: newUser._id,
                fullName: newUser.fullName,
                email: newUser.email
            }
        });

    }catch(error){
        console.error("Signup error: ", error);

        res.status(500).json({
            message: "Internal Server Error"
        });
    }
};

const login = async (req, res) => {
    try{
        const {email, password} = req.body;

        if(typeof email !== "string" || typeof password !== "string" || !email.trim() || !password){
            return res.status(400).json({
                message: "Email and password are required"
            });
        
        }

        const normalizedEmail = email?.trim().toLowerCase();

        const user = await User.findOne({
            email: normalizedEmail
        });

        if(!user){
            return res.status(401).json({
                message:"Invalid credentials"
            });
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.password);

        if(!isPasswordCorrect){
            return res.status(401).json({
                message: "Invalid credentials"
            });
        }

        generateToken(user._id, res);

        res.status(200).json({
            message: "Login successful",
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email
            }
        });

    }catch(error){
        console.error("Login error: " , error);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

const logout = (req, res) => {
    res.cookie("jwt", " ", {
        maxAge: 0
    });

    res.status(200).json({
        message: "Logout successful"
    });
};

const updateProfile = async (req, res) => {
    try{
        const {fullName, profilePic} = req.body;

        const updateData = {};

        if(fullName){
            updateData.fullName = fullName;
        }

        if(profilePic){
            updateData.profilePic = profilePic;
        }

        const updatedUser = await User.findByIdAndUpdate(
            req.userId, 
            updateData, 
            { new: true }
        ).select("-password");

        if (!updatedUser){
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json(updatedUser);

    }catch(error){
        console.error("Error in updateProfile: ", error);
        res.status(500).json({
            message: "Internal server error"
        });
    }
}

module.exports = {signup, login, logout, updateProfile};