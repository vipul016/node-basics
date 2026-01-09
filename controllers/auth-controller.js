const User = require('../models/user')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken');

const registerUser = async (req,res) => {
    try{
        const {username,email,password,role} = req.body;
        const checkExistisingUser = await User.findOne({
            $or: [{username,email}]
        })
        if(checkExistisingUser){
            return res.status(400).json({
                success: false,
                message : "User with same email or username already exists"
            })
        }

        // hash user password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password,salt);

        // create a new user and save in database
        const newCreatedUser = new User({
            username,
            email,
            password : hashedPassword,
            role : role || 'user'
        });
         await newCreatedUser.save();
         if(newCreatedUser){
            res.status(201).json({
                success: true,
                message : 'User Registered Successfully !'
            })
         }else{
            res.status(400).json({
                success: false,
                message: 'Unable to Register User'
            })
         }

    }catch(e){
        console.log(e);
        res.status(500).json({
            success: false,
            message : "Some Error Occurred"
        })
    }
}

const loginUser = async (req,res) =>{
    try{
        const {username,password} = req.body;

        const checkUserExists = await User.findOne({username});
        if(!checkUserExists){
            res.status(400).json({
                success: false,
                message : "Invaild Username"
            });
        }
        const passMatch = await bcrypt.compare(password,checkUserExists.password);
        if(!passMatch){
            res.status(400).json({
                success: false,
                message : "Invaild Credentials"
            });
        }
        // bearer token - creater user tokenn
        const accessToken = jwt.sign({
            userId: checkUserExists._id,
            username : checkUserExists.username,
            role:  checkUserExists.role
        },process.env.JWT_SECRET_KEY,{
            expiresIn: '15m'
        });
        res.status(200).json({
            success: true,
            message : "Logged in Successful",
            accessToken
        })

    }catch(e){
        console.log(e);
        res.status(500).json({
            success: false,
            message : "Some Error Occurred"
        })
    }
}

module.exports = {registerUser,loginUser}