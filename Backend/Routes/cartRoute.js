import express from 'express';
import { addCart, updateCart, getUserCart } from '../Controllers/cartController.js';
import authUser from '../middlewaare/auth.js';

const cartRouter = express.Router();

cartRouter.post('/get', authUser, getUserCart);
cartRouter.post('/add', authUser, addCart);
cartRouter.post('/update', authUser, updateCart);

export default cartRouter;
