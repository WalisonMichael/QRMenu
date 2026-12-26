const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema({

    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true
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
        unique: true,
        lowercase: true,
        trim: true
    },

    logo: {
        type: String,
        default: null
    },

   url:{
        type:String,
        required:true
   },
    description: {
        type: String,
        maxlength: 1000,
        default: ''
    },

    email: {
        type: String,
        lowercase: true,
        trim: true,
        default: null
    },

    phone: {
        type: String,
        trim: true,
        default: null
    },

    address: {
        street: String,
        city: String,
        state: String,
        country: {
            type: String,
            default: 'Nigeria'
        }
    },

    currency: {
        type: String,
        default: 'NGN'
    },

    timezone: {
        type: String,
        default: 'Africa/Lagos'
    },

    status: {
        type: String,
        enum: ['active', 'inactive', 'suspended', 'pending'],
        default: 'active'
    },

    isVerified: {
        type: Boolean,
        default: false
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

}, {
    timestamps: true
});


module.exports = mongoose.model('Restaurant', restaurantSchema);