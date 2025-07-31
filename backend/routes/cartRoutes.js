import express from 'express'
import { protectRoute } from '../middleware/protectRoute.js'
import { addToCart, getCart, removeFromCart } from '../controllers/cartControllers.js'

const router=express.Router()

router.post('/add',protectRoute,addToCart)
router.delete('/remove/:productId',protectRoute,removeFromCart)
router.get('/',protectRoute,getCart)




export default router