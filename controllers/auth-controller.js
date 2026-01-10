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
            return res.status(400).json({
                success: false,
                message : "Invaild Username"
            });
        }
        const passMatch = await bcrypt.compare(password,checkUserExists.password);
        if(!passMatch){
            return res.status(400).json({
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
        return res.status(200).json({
            success: true,
            message : "Logged in Successful",
            accessToken
        })

    }catch(e){
        console.log(e);
        return res.status(500).json({
            success: false,
            message : "Some Error Occurred"
        })
    }
}

const changePassword = async(req,res) =>{
    try{
        const userId = req.userInfo.userId;

        // extract old and new password 
        const {oldPassword,newPassword} = req.body;
        // find the current logged in user

        const user = await User.findById(userId);

        if(!user){
            return res.status(400).json({
                success: false,
                message : 'User not found!'
            })
        }

        // check if old password is correct 
        const isPasswordMatched  = await bcrypt.compare(oldPassword,user.password)
        if(!isPasswordMatched){
            return res.status(400).json({
                success: false,
                message : 'Old Password is incorrect!'
            })
        }
        // hash the new password here
        const salt = await bcrypt.genSalt(10);
        const newHashedPass = await bcrypt.hash(newPassword,salt);

        // update user password

        user.password = newHashedPass;

        await user.save();

        return res.status(200).json({
            success: true,
            message : "password changed successfully"
        })

    }catch(e){
        console.log(e);
        return res.status(500).json({
            success: false,
            message : "Some Error Occurred"
        })
    }
}

module.exports = {registerUser,loginUser,changePassword}