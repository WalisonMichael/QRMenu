const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({

    restaurant: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Restaurant',
        required: true
    },

    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        required: true
    },

    name: {
        type: String,
        required: true,
        trim: true,
        maxlength: 150
    },

    slug: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },

    description: {
        type: String,
        default: ''
    },

    image: {
        type: String,
        default: null
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    hasVariants: {
        type: Boolean,
        default: false
    },

    availability: {
        type: Boolean,
        default: true
    },

    preparationTime: {
        type: Number,
        default: 15,
        min: 1
    },

    isFeatured: {
        type: Boolean,
        default: false
    },

    sortOrder: {
        type: Number,
        default: 0
    }

}, {
    timestamps: true
});


// Product names must be unique per restaurant
productSchema.index(
    {
        restaurant: 1,
        name: 1
    },
    {
        unique: true
    }
);


productSchema.index({
    restaurant: 1,
    category: 1,
    availability: 1
});


module.exports = mongoose.model(
    'Product',
    productSchema
);