import express from 'express'
const router=express.Router()

import { signUp,signIn,logout } from '../controllers/authControllers.js'



router.post('/signup',signUp)
router.post('/signin',signIn)
router.post('/logout',logout)










export default router