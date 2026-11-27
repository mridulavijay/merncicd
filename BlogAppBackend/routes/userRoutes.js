const express=require('express');
const router= express.Router();
router.use(express.json());
router.use(express.urlencoded({extended:true}));
const userModel=require('../model/UserData');
const jwt=require('jsonwebtoken');

router.post('/login',async(req,res)=>{
    try {
        const user= await userModel.findOne({email:req.body.email});
        if(!user){
            res.status(404).send({message:'User not found'})
        } else{
            if(user.password==req.body.password){
                const payload={email:user.email,password:user.password}
                const token=jwt.sign(payload,'blogApp');
                res.status(200).send({message:'Login successful',jtoken:token})  
            }else{
                res.status(404).send({message:'Invalid credentials'})
            }
        }  
    } catch (error) {
        res.status(404).send({message:'Error in server'})
    }

})

















module.exports=router;