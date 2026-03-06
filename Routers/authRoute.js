import express from "express";
import { 
    acceptUserRole,
    getAllUsers,
    getUserProfile,
    loginUser,
    logoutUser,
    registerAdmin,
    updateUserProfile
 } from "../Controller/userController.js";
import { product } from "../Middleware/authMiddleware.js";

export const authRouter = express.Router();


// Get Method
authRouter.get("/all-users", getAllUsers);

authRouter.get("/profile", product , getUserProfile);

authRouter.get("/accept-role/:id" , acceptUserRole);

authRouter.get("/logout", product, logoutUser);

// Post Method

authRouter.post("/register-admin", registerAdmin);

authRouter.post("/login", loginUser);


// Put Method

authRouter.put("/update-profile", product , updateUserProfile);

// Delete Method



export default authRouter;