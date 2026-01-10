// Run this with: node test-cloudinary.js

const cloudinary = require('cloudinary').v2;

// HARDCODE YOUR CREDENTIALS HERE FOR TESTING
cloudinary.config({ 
  cloud_name: 'dizipjhoe', 
  api_key: '161847298492114', 
  api_secret: 'mCOuQVvAnRp-9EXP9DHN3khFYwE'
});

const testUpload = async () => {
  try {
    console.log("Attempting to connect to Cloudinary...");
    
    // Try to upload a random image from the internet
    const result = await cloudinary.uploader.upload("https://upload.wikimedia.org/wikipedia/commons/a/ae/Olympic_flag.jpg", {
      public_id: "test_connection_image"
    });

    console.log("✅ SUCCESS! Connected to Cloudinary.");
    console.log("Image URL:", result.secure_url);
    
  } catch (error) {
    console.log("❌ FAILED to connect.");
    console.error("Error details:", error.message);
  }
};

testUpload();