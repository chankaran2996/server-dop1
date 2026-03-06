import User from "../Models/userModel.js";
import transporter from "../Config/nodemailerAuth.js";


export const addMermber = async (req,res) => {
    try {
        const { name, email, role } = req.body;
        const user = await User.findOne({ email });
        if (user) {
            if(user.isRoleAccepted === true){
                return res.status(400).json({ message: "User already exists" });
            }else if(user.role !== role){
                return res.status(400).json({ message: "User with this email already requested a different role" });
            }
        }
        const newUser = await User.create({ name, email, role });
        const acceptUrl = `http://localhost:8080/api/v1/auth/accept-role/${newUser._id}`;
        // Send email notification
        const mailOptions = {
            // from: process.env.EMAIL_USER,
            to: email,
            subject: 'Role Assignment Notification',
            text: `Hello ${name},\n\nYou have been assigned the role of ${role} in our system. Please accept in to your account by clicking the link ${acceptUrl}.\n\nBest regards,\nAdmin Team`
        };
        await transporter.sendMail(mailOptions);
        res.status(201).json({ message: "Member added successfully", user: newUser });
    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
}