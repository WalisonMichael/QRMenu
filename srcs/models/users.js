const mongoose = require('mongoose');
//const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({

    fullname: {
        type: String,
        required: true,
        trim: true,
        minlength: 2,
        maxlength: 100
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
     phone: {
        type: String,
        trim: true,
        default: null
    },
    password: {
        type: String,
        required: true,
        
    },

   

    profileImage: {
        type: String,
        default: null
    },

    role: {
        type: String,
        enum: ['user', 'platform_admin'],
        default: 'platform_admin'
    },

    isVerified: {
        type: Boolean,
        default: false
    },
    
    status: {
        type: String,
        enum: ['active', 'suspended', 'pending'],
        default: 'active'
    },

    lastLogin: {
        type: Date,
        default: null
    }

}, {
    timestamps: true
});

module.exports = mongoose.model('users',userSchema);