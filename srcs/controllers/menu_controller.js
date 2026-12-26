const Category_model = require('../models/category');
const QRCode_model = require('../models/QRCode');
const product_model = require('../models/products');

exports.home = async(req,res)=>{
    locals={
         title:"Home MENU"
    }
     try{
              const {token} = req.params;
              const qr = await QRCode_model.findOne({
                  qrCode:token,
                  status:true
              })
              .populate('Restaurant')
              .populate('RestaurantTable')
              if(!qr || qr.restaurant || qr.table){
                   return res.status(404).render('menu/404');
              }
              const restaurantID = qr.restaurant._id;

              // get restaurant category
              
     }catch(err){
           console.log(err.message);
     }
      res.render('menu/index',locals)
     
}