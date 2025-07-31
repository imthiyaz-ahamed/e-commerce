import Cart from "../models/cartModel";
import Slipper from "../models/productModel";

export const addToCart=async(req,res)=>{
    try {
        const userId=req.user._id;
        const {productId,quantity}=req.body;

        const product=await Slipper.findById(productId);
        if(!product){
            return res.status(404).json({message:"product not found"})
        }

        let cart=await Cart.findOne({user:userId})

        if(cart){
            const itemIndex=cart.items.findIndex(item=>item.product.equals(productId))
            if(itemIndex>-1){
                cart.items[itemIndex].quantity+=quantity;
            } else{
                cart.items.push({product:productId,quantity})
            }
        } else{
            cart=new Cart({
                user:userId,
                items:[{product:productId,quantity}]
            })
        }

        await cart.save()
        res.status(200).json(cart)
        
    } catch (error) {
        console.log(error.message)
        res.status(500).json({error:"failed to add cart"})
        
    }
}

export const getCart=async(req,res)=>{
    try {
        const userId=req.user._id;
        const cart =await Cart.findOne({user:userId}).populate('items.product')

        if(!cart){
            return res.status(404).json({message:"cart is empty"})
        }
        res.status(200).json(cart)
    } catch (error) {
        console.log(error.message)
        res.status(500).json({error:"failed to get cart"})
        
    }
}

export const removeFromCart=async(req,res)=>{
    try {
        const userId=req.user._id;
        const productId=req.params.productId;

        const cart=await Cart.findOne({user:userId})

        if(!cart){
            return res.status(404).json({message:"product not found"})
        }

        cart.items=cart.items.filter(item=>item.product.toString()!==productId)

        await cart.save()
        res.status(200).json({message:"item removed from cart",cart})
    } catch (error) {
        console.log(error.message)
        res.status(500).json({error:"failed to removefrom cart"})
        
    }
}