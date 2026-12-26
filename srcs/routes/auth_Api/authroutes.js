const express= require('express');
const router = express.Router();
const authController = require('../../controllers/auth/auth_api');


router.post('/UserRegister',authController.registerUser);
router.post('/UserLogin',authController.UserLogin);
router.post('/EmployeeLogin',authController.EmployeeLogin);




module.exports =router;