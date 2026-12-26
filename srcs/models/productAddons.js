const mongoose = require('mongoose');

const ProductAddonSchema = new mongoose.Schema({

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

    groupName: {
        type: String,
        default: 'Extras',
        trim: true
    },

    name: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        default: ''
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    image: {
        type: String,
        default: ''
    },

    isRequired: {
        type: Boolean,
        default: false
    },

    maxSelection: {
        type: Number,
        default: 0,
        min: 0
    },

    status: {
        type: Boolean,
        default: true
    },

    sortOrder: {
        type: Number,
        default: 0
    }

}, { timestamps: true });

ProductAddonSchema.index(
    { restaurant: 1, product: 1, groupName: 1, name: 1 },
    { unique: true }
);

module.exports = mongoose.model('ProductAddon', ProductAddonSchema);