const { uploadToCloudinary } = require('../helpers/cloudinary-helper');
const Image = require('../models/image')

const uploadImage = async(req,res) =>{
    try{
        if(!req.file){
            return res.status(400).json({
                success: false,
                message : "File is Required! Please upload an image"
            })
        }
        const uploadResult = await uploadToCloudinary(req.file.path)
        if (!uploadResult) {
            return res.status(500).json({
                success: false,
                message: "Cloudinary upload failed. Check server logs."
            });
        }

        const { url, public_id } = uploadResult;

        const newImage = new Image({
            url,
            publicId,
            uploadedBy : req.userInfo.userId
        })

        await newImage.save();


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