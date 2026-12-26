const mongoose = require('mongoose');

const productVariantSchema = new mongoose.Schema({

    restaurant: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Restaurant',
        required: true
    },

    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true
    },

    name: {
        type: String,
        required: true,
        trim: true
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    availability: {
        type: Boolean,
        default: true
    },

    sortOrder: {
        type: Number,
        default: 0
    }

}, {
    timestamps: true
});



module.exports = mongoose.model(
    'ProductVariant',
    productVariantSchema
);