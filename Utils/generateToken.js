import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const generateToken = (id , res) => {
    const token = jwt.sign(
        {
            id,
        },
        process.env.JWT_SECRET,
        {
            expiresIn: '8h',
        }
    );

    // Set token in HTTP-only cookie
    res.cookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production', // Use secure cookies in production
        sameSite: 'strict',
        maxAge: 8 * 60 * 60 * 1000, // 8 hours
    });
}

export default generateToken;