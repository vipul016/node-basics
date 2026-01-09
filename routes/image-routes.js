const express = require('express')
const authMiddleware = require('../middleware/auth-middleware')
const adminMiddleware = require('../middleware/admin-middleware')
const uploadMiddleware = require('../middleware/upload-middleware');
const { uploadImage } = require('../controllers/image-controller');
const router = express.Router();

router.post('/upload',authMiddleware,uploadMiddleware.single('image'),uploadImage)

module.exports = router;