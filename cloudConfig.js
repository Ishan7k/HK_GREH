const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

//CONFIGURATION
cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET,
});

//CLOUD STORAGE DETAILS
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'HK_Dev',  //MERE STORAGE FOLDER KA NAME
    allowerdFormats: ["png", "jpg", "jpeg"], //ALLOWED TYPES
  }, 
});

module.exports = {
    cloudinary,
    storage,
};