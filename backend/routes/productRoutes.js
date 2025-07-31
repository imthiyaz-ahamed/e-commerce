import express from 'express'
const router=express.Router();

import { getProducts,createProducts,updateProduct,deleteProduct,getProductsById } from '../controllers/productControllers.js';
import {protectRoute} from '../middleware/protectRoute.js';


router.post('/',protectRoute,createProducts)
router.get('/',getProducts);
router.get('/',getProductsById)
router.put('/:id',protectRoute,updateProduct)
router.delete('/:id',protectRoute,deleteProduct)







 



export default router;