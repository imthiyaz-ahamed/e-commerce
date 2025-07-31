import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import cors from 'cors'
import cookieParser from 'cookie-parser'

import DB from './mongoDB/DB.js'
import authRoutes from './routes/authRoutes.js '
import productRoutes from './routes/productRoutes.js'
import cartRoutes from './routes/cartRoutes.js '
import orderRoutes from './routes/orderRoutes.js'
 
const app=express()
dotenv.config()
const PORT=process.env.PORT
app.use(cors())
app.use(express.json())
app.use(cookieParser())

app.use('/api/auth',authRoutes)
app.use('/api/product',productRoutes)
app.use('/api/cart',cartRoutes)
app.use('/api/orders', orderRoutes);



app.listen(PORT,()=>{
    console.log(`app running on ${PORT}`)
    DB()
})