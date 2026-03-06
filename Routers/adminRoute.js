import expreess from 'express';
import { addMermber } from '../Controller/adminControlller.js';
import { adminOnly, product } from '../Middleware/authMiddleware.js';


const adminRouter = expreess.Router();


// Get Method


// Post Method
adminRouter.post("/add-member",product,adminOnly, addMermber);


// Put Method



// Delete Method







export default adminRouter;