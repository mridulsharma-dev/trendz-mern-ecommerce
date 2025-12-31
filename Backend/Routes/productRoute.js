import express from 'express'
import{addProduct,listProduct,removeProduct,singleProduct} from '../Controllers/productController.js'
import upload from '../middlewaare/multer.js';
import adminAuth from '../middlewaare/adminAuth.js';

const productRouter=express.Router();

productRouter.post('/add',adminAuth,upload.fields([{name:'image1',maxCount:1},{name:'image2',maxCount:1},{name:'image3',maxCount:1},{name:'image4',maxCount:1}]),addProduct)
productRouter.post('/remove',adminAuth,removeProduct)
productRouter.post('/single',adminAuth,singleProduct)
productRouter.get('/list',listProduct)

export default productRouter