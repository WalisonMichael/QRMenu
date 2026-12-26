const express = require('express');
const router = express.Router();

const menu_controller = require('../controllers/menu_controller');
const authController  = require('../controllers/auth/auth');
const user_controller = require('../controllers/userPages_controller');
const  protect = require('../middleware/UserAuthenticationToken');
const preventCache = require('../utils/preventCache');
const authoriseRole = require('../middleware/Role');
const protectMember = require('../middleware/membershipAuth');


// Menu Routes
router.get('/menu/:token',menu_controller.home);

//auth Routes
 router.get('/Registration',authController.UserRegistration);
 router.get('/Login',authController.UserLogin);
 router.get('/LoginEmployee',authController.EmployeeLogin);

// Resturant User Routes
router.get('/Dashboard',protect,preventCache,user_controller.dashboard);
router.get('/Resturants',protect,preventCache,user_controller.Resturants);
router.get('/viewResturants',protect,preventCache,user_controller.viewResturant);
router.get('/ResturantMembers',protect,preventCache,user_controller.Membership);
router.get('/ResturantTables',protect,preventCache,user_controller.ResurantTables);
router.get('/ResturantCategory',protect,preventCache,user_controller.ResurantCategory);
router.get('/viewCategories',protect,preventCache,user_controller.viewCategory);
router.get('/Products',protect,preventCache,user_controller.foodProduct);
router.get('/viewProducts',protect,preventCache,user_controller.viewProduct)
router.get('/qrcode',protect,preventCache,user_controller.qrcode);
router.get('/logout',user_controller.logout);

module.exports = router;