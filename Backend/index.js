import express from 'express'
import cors from 'cors'
import 'dotenv/config' 
import connectDB from './config/dbconfig.js';
import connectCloudinary from './config/cloudnary.js';
import userRouter from './Routes/userRoute.js';
import productRouter from './Routes/productRoute.js';
import cartRouter from './Routes/cartRoute.js';
import orderRouter from './Routes/orderRoute.js';

// App config
const app=express();
const port = process.env.PORT || 8000
connectDB();
connectCloudinary();

// middlewares

app.use(express.json())
app.use(cors())

// api endpoint

app.use("/api/user",userRouter)
app.use("/api/product",productRouter)
app.use("/api/cart",cartRouter)
app.use("/api/order",orderRouter)

app.get('/',(req,res)=>{
    res.send('api working')
})

app.listen(port,()=>{
    console.log('server started on port:' +port)
})