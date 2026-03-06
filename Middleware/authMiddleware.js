import User from "../Models/userModel.js";
import jwt from "jsonwebtoken";

// Middleware to protect routes
export const product = async (req, res, next) => {
    let token = req.cookies.token;
    if (token) {
        try {
            // token = req.headers.authorization.split(" ")[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = await User.findById(decoded.id).select("-password");
            next();
        } catch (error) {
            return res.status(401).json({ message: "Not authorized, token failed" });
        }
    }

    if (!token) {
        return res.status(401).json({ message: "Not authorized, no token" });
    }
};


// Middleware for role-based access
export const adminOnly = (req, res, next) => {
    if (req.user && req.user.role === "admin") {
        next();
    } else {
        return res.status(401).json({ message: "Not authorized, access denied" });
    }
};


// Middleware for role-based access
export const reviewerOnly = (req, res, next) => {
    if (req.user && req.user.role === "reviewer") {
        next();
    } else {
        return res.status(401).json({ message: "Not authorized, access denied" });
    }
};

// Middleware for role-based access
export const userOnly = (req, res, next) => {
    if (req.user && req.user.role === "user") {
        next();
    } else {
        return res.status(401).json({ message: "Not authorized, access denied" });
    }
};