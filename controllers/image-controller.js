const { uploadToCloudinary } = require('../helpers/cloudinary-helper');
const Image = require('../models/image')
const fs = require('fs');

const uploadImage = async(req,res) =>{
    try{
        console.log(req.file);
        if(!req.file){
            return res.status(400).json({
                success: false,
                message : "File is Required! Please upload an image"
            })
        }
        console.log(req.file);
        const {url,publicId} = await uploadToCloudinary(req.file.path)

        const newImage = new Image({
            url,
            publicId,
            uploadedBy : req.userInfo.userId
        })

        await newImage.save();

        fs.unlinkSync(req.file.path);

        res.status(201).json({
            success: true,
            message : "Image Uploaded Successfully"
        })

    }catch(e){
        console.error(e);
        res.status(500).json({
            success: false,
            message: "something went wrong! Please try again"
        })
    }
}

module.exports = {
    uploadImage
}