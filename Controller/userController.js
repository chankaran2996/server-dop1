import transporter from "../Config/nodemailerAuth.js";
import User from "../Models/userModel.js";
import generateToken from "../Utils/generateToken.js";


export const registerAdmin = async (req, res) => {
    try {
        const { name, email, password, phone, adminCode } = req.body;
        if (adminCode !== process.env.ADMIN_CODE) {
            return res.status(400).json({ message: "Invalid admin code" });
        }
        const user = await User.create({
            name,
            email,
            password,
            phone,
            role: "admin",
        });
        res.status(201).json({
            success: true,
            user: {
                id: user._id, 
                name: user.name, 
                email: user.email, 
                role: user.role
            },
            message: "Admin registered successfully",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        const isMatch = await user.matchPassword(password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        if (!user.isRoleAccepted) {
            return res.status(403).json({ message: "Verify your email and accept your role" });
        }

        generateToken(user._id , res);
        res.status(200).json({
            success: true,
            user: {
                id: user._id, 
                name: user.name, 
                email: user.email, 
                role: user.role
            },
            message: "User logged in successfully",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const getUserProfile = async (req, res) => {
    try {
        const userId = req.user._id;
        const user = await User.findById(userId).select("-password");
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({
            success: true,
            user,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const updateUserProfile = async (req, res) => {
    try {
        const userId = req.user._id;
        const { name, phone, profilePicture } = req.body;
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        user.name = name || user.name;
        user.phone = phone || user.phone;
        user.profilePicture = profilePicture || user.profilePicture;
        await user.save();
        res.status(200).json({
            success: true,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                profilePicture: user.profilePicture
            },
            message: "User profile updated successfully",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password");
        res.status(200).json({
            success: true,
            users,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const deleteUser = async (req, res) => {
    try {
        const userId = req.params.id;
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        await user.remove();
        res.status(200).json({
            success: true,
            message: "User deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const acceptUserRole = async (req, res) => {
    try {
        const userId = req.params.id;
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        // program to generate random strings

// declare all characters
        const characters ='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

        function generateString(length) {
        let result = '';
        const charactersLength = characters.length;
        for ( let i = 0; i < length; i++ ) {
            result += characters.charAt(Math.floor(Math.random() * charactersLength));
        }   

        return result;
        }
        const tempPassword = generateString(8);
        user.password = tempPassword;
        user.isRoleAccepted = true;
        await user.save();


        // Send email notification
        const mailOptions = {
            // from: process.env.EMAIL_USER,
            to: user.email,
            subject: 'Welcome to portal',
            text: `Hello ${user.name},\n\nYour role of ${user.role} has been accepted. You can now log in to your account using the following temporary password: ${tempPassword}\n\nPlease change your password after logging in.\n\nBest regards,\nAdmin Team`
        };
        await transporter.sendMail(mailOptions);
        res.status(200).json({
            success: true,
            message: "User role accepted successfully",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const logoutUser = async (req, res) => {
    try {
        res.clearCookie("token");
        res.status(200).json({
            success: true,
            message: "User logged out successfully",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

