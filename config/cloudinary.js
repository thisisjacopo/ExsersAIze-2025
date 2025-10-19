// config/ cloudinary.js
const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer = require('multer');

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_KEY,
    api_secret: process.env.CLOUDINARY_SECRET
});

const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'excersaize-uploads',
        allowed_formats: ['jpg', 'png', 'jpeg'],
        public_id: (req, file) => {
            return file.originalname.split('.')[0] + '-' + Date.now();
        }
    }
});

const uploadCloud = multer({
    storage: storage
});

module.exports = uploadCloud;
