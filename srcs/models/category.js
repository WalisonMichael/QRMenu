const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({

    restaurant: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Restaurant',
        required: true
    },

    name: {
        type: String,
        required: true,
        trim: true,
        maxlength: 100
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

    status: {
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





// Category slugs must also be unique per restaurant
/*categorySchema.index(
    {
        restaurant: 1,
        slug: 1
    },
    {
        unique: true
    }
);*/


module.exports = mongoose.model(
    'Category',
    categorySchema
);