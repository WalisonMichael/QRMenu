const mongoose = require('mongoose');

const branchSchema = new mongoose.Schema({

    restaurant: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Restaurant',
        required: true,
        index: true
    },

    branchName: {
        type: String,
        required: true,
        trim: true
    },

    branchCode: {
        type: String,
        required: true,
        uppercase: true,
        trim: true
    },

    phone: {
        type: String,
        default: null
    },

    email: {
        type: String,
        lowercase: true,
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

    manager: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null
    },

    isMainBranch: {
        type: Boolean,
        default: false
    },

    status: {
        type: String,
        enum: ['active', 'inactive'],
        default: 'active'
    }

}, {
    timestamps: true
});


// Branch codes must be unique within each restaurant
branchSchema.index(
    { restaurant: 1, branchCode: 1 },
    { unique: true }
);


module.exports = mongoose.model('Branch', branchSchema);