import Slipper from '../models/productModel.js'

export const createProducts=async(req,res)=>{
    try {
        const {name,price,category,image,description}=req.body;

        const newProduct=new Slipper({
            name,
            price,
            category,
            image,
            description,
            createdBy:req.user._id
        })
        await newProduct.save()
        res.status(200).json(newProduct)
        
    } catch (error) {
        console.log(error.message)
        res.status(500).json({error:"failed to create product"})
        
    }

}

export const getProducts=async(req,res)=>{
    try {
        const {category}=req.query;
        const filter=category?{category}:{};
        const products=await Slipper.find(filter)
        res.status(200).json(products)
        
    } catch (error) {
        console.log(error.message)
        res.status(500).json({error:'error fetching products'})
    }
}

export const  getProductsById=async(req,res)=>{
    try {
        const  id=req.params.id;
        
        const product=await Slipper.findById(id)
        if(!product){
            return res.status(404).json({message:"product not found"})
        }

        res.json(product)

        
    } catch (error) {
        console.log(error.message)
        res.status(500).json({error:"failed to fetch products"})
        
    }
}

export const updateProduct=async(req,res)=>{
    try {
        const productId=req.params.id;
        const {name,price,category,image,description}=req.body;

        const product=await Slipper.findById(productId)
        if(!product){
            return res.status(404).json({message:"product not found"})
        }

        if(name){
            product.name=name
        }
        if(price) product.price=price
        if(category) product.category=category
        if(image) product.image=image
        if(description) product.description=description

        const updatedProduct=await product.save()

        res.json(updatedProduct)
        
    } catch (error) {
        console.log(error.message)
        res.status(500).json({error:"failed to update product"})
        
    }
}

export const deleteProduct=async(req,res)=>{
    try {
        const id=req.params.id;

        const product=await Slipper.findById(id)

        if(!product){
            return res.status(404).json({message:"product not found"})
        }

        await product.deleteOne()
        res.status(200).json({message:"product deleted successfully"})
        
    } catch (error) {
        console.log(error.message)

        res.status(500).json({error:"failed to delete product"})
        
    }
}