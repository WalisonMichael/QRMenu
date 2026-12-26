const mongoose = require('mongoose');

const restaurantTableSchema = new mongoose.Schema({

    restaurant: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Restaurant',
        required: true
    },

   /* branch: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Branch',
        required: true
    },*/

    tableNumber: {
        type: String,
        required: true,
        trim: true,
        uppercase: true
    },

    tableName: {
        type: String,
        default: null,
        trim: true
    },

    capacity: {
        type: Number,
        required: true,
        min: 1,
        default: 2
    },

    status: {
        type: String,
        enum: [
            'available',
            'occupied',
            'reserved',
            'inactive'
        ],
        default: 'available'
    },

    description: {
        type: String,
        default: ''
    }

}, {
    timestamps: true
});


// Prevent duplicate table numbers in the same branch
restaurantTableSchema.index(
    {
        restaurant: 1,
        branch: 1,
        tableNumber: 1
    },
    {
        unique: true
    }
);


module.exports = mongoose.model(
    'RestaurantTable',
    restaurantTableSchema
);