import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
    },
    email: {
        type: String,
        unique: true,
    },
    password: {
        type: String,
    },
    phone: {
        type: Number,
    },
    role: {
        type: String,
        enum: ["admin", "user", "reviewer" ],
        default: "user",
    },
    resettoken: {
        type: String,
    },
    resettokenexp: {
        type: Date,
    },
    profilePicture: {
        type: String,
        default: "",
    },
    isRoleAccepted: {
        type: Boolean,
        default: false,
    },
}, { timestamps: true });


// Hash password before saving
userSchema.pre("save", async function () {
    if (!this.isModified("password")) {
        return ;
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    
});

// Method to compare password
userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};


const User = mongoose.model("user", userSchema);

export default User;