const QRCode_Model = require('../models/QRCode');
const Restaurant_Model = require('../models/resturant');
const ResturantTable_Model = require('../models/ResturantTable');
const QR = require('qrcode');
const crypto = require('crypto');
require('dotenv').config();



exports.generateQRCode = async (req, res) => {
    const { tableID,slug } = req.body
    try {
        const resturant = await Restaurant_Model.findOne({ owner: req.user.id,slug:slug });
        if (!resturant) {
            return res.status(404).json({
                success: false,
                message: 'Restaurant not found'
            });
        }
        
        const table = await ResturantTable_Model.findOne({
            _id: tableID,
            restaurant: resturant._id
        })
        if (!table) {
            return res.status(404).json({
                success: false,
                message: 'Restaurant table not found'
            });

        }

        //check exixting QR code

        const existingQR = await QRCode_Model.findOne({
            restaurant: resturant._id,
            table: table._id
        });

        if (existingQR !==null) {
            return res.status(400).json({
                success: false,
                message: 'QR code already exists for this table'
            });
        }
        //generate Unique token

        const token = crypto.randomBytes(24).toString('hex');
        const baseURL = process.env.BASE_URL;
        const qrUrl = `${baseURL}/menu/${token}`;

        //Generate QR image

        const qrImage = await QR.toDataURL(qrUrl, {
            width: 500,
            margin: 2,
            errorCorrectionLevel: 'H'
        });

        const newQr = await QRCode_Model.create({
            restaurant: resturant._id,
            table: table._id,
            qrCode: token,
            qrImage: qrImage,
            qrUrl: qrUrl
        });
        if (!newQr) {
            return res.status(400).json({
                success: false,
                message: 'Unable to create QR-Code'
            });
        }
        return res.status(200).json({

            success: true,

            message: 'QR code generated successfully',

            data: newQr

        });

    } catch (err) {
        console.log(err.message)
        return res.status(500).json({

            success: false,

            message: 'Unable to generate QR code',

            error: err.message

        });
    }
}




// FETCH RESTAURANT QR CODES

exports.getRestaurantQRCodes = async (req, res) => {
        const slug = req.params.getslug
    try {
        
        const restaurant = await Restaurant_Model.findOne({
            owner: req.user.id,
            slug:slug
        });
       
        if (!restaurant) {
             console.log('resturant not found')
            return res.status(404).json({
                success: false,
                message: 'Restaurant not found'
            });

        }
        
        const codes = await QRCode_Model.find({
            restaurant: restaurant._id
        })
        .populate('table')
        .sort({ createdAt: -1 });
        return res.json({

            success: true,

            data: codes

        });

    } catch (error) {

        return res.status(500).json({

            success: false,

            message: 'Unable to fetch QR codes'

        });

    }

};


exports.getQRCodes = async (req, res) => {
        const restaurantId = req.params.getResturant;
    try {
        
        const codes = await QRCode_Model.find({
            restaurant: restaurantId
        })
        .populate('table')
         .sort({ createdAt: -1 });
        return res.json({

            success: true,

            data: codes

        });

    } catch (error) {
        console.log(err.message)
        return res.status(500).json({

            success: false,

            message: 'Unable to fetch QR codes'

        });

    }

};


// DELETE QR CODE

exports.deleteQRCode = async (req, res) => {
  const {slug,id}=req.body;
  console.log(req.body)
    try {

        const restaurant = await Restaurant_Model.findOne({
            owner: req.user.id,
             slug:slug
        });

        if (!restaurant) {

            return res.status(404).json({
                success: false,
                message: 'Restaurant not found'
            });

        }

        const qr = await QRCode_Model.findOneAndDelete({

            _id: id,

            restaurant: restaurant._id

        });

        if (!qr) {

            return res.status(404).json({

                success: false,

                message: 'QR code not found'

            });

        }

        return res.json({

            success: true,

            message: 'QR code deleted successfully'

        });

    } catch (error) {

        return res.status(500).json({

            success: false,

            message: 'Unable to delete QR code'

        });

    }

};