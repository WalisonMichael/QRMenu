const express = require('express');
const router = express.Router();
const api_controller = require('../controllers/generalAPI/generalApi');
const protected = require('../middleware/UserAuthenticationToken');
const QRController = require('../controllers/QRCodeController');
const upload = require('../utils/uploads');
const uploadCloudinary = require('../utils/cloudinary_multer');


router.post('/saveResturant',protected,uploadCloudinary.single('image'),api_controller.saveResturant);
router.get('/fectResturant',protected,api_controller.fetchResturant);
router.put('/editResturant',protected,api_controller.EditResturant);
router.post('/saveResturantMembers',protected,api_controller.saveResturantMembers);
router.post('/SaveTables',protected,api_controller.saveTable);
router.post('/resturantCategory',protected,uploadCloudinary.single('image'),api_controller.restaurantCategory);
router.get('/viewCategory/:getResturant',protected,api_controller.viewCategory);
router.get('/viewResturant',protected,api_controller.viewResturant);
router.delete('/deleteCategory/:id',protected,api_controller.deleteCategory);
router.post('/saveFoodProduct',protected,uploadCloudinary.single('image'),api_controller.saveFoodProduct);
router.get('/getfoodProduct',protected,api_controller.getFoodProduct)
router.get('/getSingle_foodProduct/:productID',protected,api_controller.getSingle_foodProduct);
router.put('/editSingle_FoodProduct',protected,api_controller.EditSingle_foodProduct);
router.delete('/deleteFood_Product/:productId',protected,api_controller.deleteSingle_foodProduct);
router.post('/addProductVariant',protected,api_controller.addFoodProductVariant);
router.post('/addProductAddon',protected,api_controller.Addons);
router.get('/getProductAddons/:productID',protected,api_controller.fetchProductAddons);
router.delete('/deleteProductAddon/:addonID',protected,api_controller.deleteAddons);
router.put('/updateProductAddon/:addonID',protected,api_controller.updateProductAddon);
router.get('/viewResturantTable/:getResturant',protected,api_controller.fectchResturantTable);
router.post('/generateQRCode',protected,QRController.generateQRCode);
router.get('/getRestaurantQRCodes/:getslug',protected,QRController.getRestaurantQRCodes);
router.delete('/deleteQRCode',protected,QRController.deleteQRCode);
router.get('/getQRCodes/:getResturant',protected,QRController.getQRCodes);





module.exports=router;