import express from 'express'
import { placeOrder,placeOrderRazorpay,allOrders,userOrders,updateStatus, verifyRazopay } from '../Controllers/orderController.js'
import adminAuth from "../middlewaare/adminAuth.js"
import authUser from '../middlewaare/auth.js'

const orderRouter=express.Router()

// admin features
orderRouter.post("/list",adminAuth,allOrders)
orderRouter.post("/status",adminAuth,updateStatus)

// payment features

orderRouter.post("/place",authUser,placeOrder)
orderRouter.post("/razorpay",authUser,placeOrderRazorpay)
orderRouter.post('/verifyRazorpay',authUser,verifyRazopay)


// user features

orderRouter.post('/userorders',authUser,userOrders)


export default orderRouter


