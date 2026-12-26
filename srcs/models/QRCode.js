const mongoose = require('mongoose');

const QRCodeSchema = new mongoose.Schema({

    restaurant: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Restaurant',
        required: true
    },

    table: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'RestaurantTable',
        required: true
    },

    qrCode: {
        type: String,
        required: true
    },

    qrImage: {
        type: String,
        required: true
    },

    qrUrl: {
        type: String,
        required: true
    },

    status: {
        type: Boolean,
        default: true
    },

    generatedAt: {
        type: Date,
        default: Date.now
    }

}, { timestamps: true });

QRCodeSchema.index(
    { restaurant: 1, table: 1 },
    { unique: true }
);

module.exports = mongoose.model('QRCode', QRCodeSchema);