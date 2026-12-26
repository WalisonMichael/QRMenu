const multer = require('multer');
const { storage } = require('../config/cloudinary');

const upload_cloudinary = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});


module.exports = upload_cloudinary;