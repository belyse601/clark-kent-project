const express = require('express')
const User = require('../model/Users')
const bcrypt = require('bcrypt')


exports.Register=async(req,res)=>{
    try{
        const {username,password}=req.body;
        const UserExist=await User.findOne({username})
        if(UserExist) return res.status(400).json({msg:"user already exist"})
           const Hashedpassword = await bcrypt.hash(password,10)
        const newUser = new User({
            username, password:Hashedpassword
        })
        await newUser.save();
        res.status(201).json({msg:'user created'})
          
    }catch(error){
        res.status(500).json({msg:'error while creating user',error});

    }
}

