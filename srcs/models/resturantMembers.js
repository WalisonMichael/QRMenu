const mongoose = require('mongoose');

const restaurantMemberSchema = new mongoose.Schema({

    restaurant: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Restaurant',
        required: true
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    role: {
        type: String,
        enum: [
            'Manager',
            'Cashier',
            'Waiter',
            'Kitchen_staff'
        ],
        default: 'Waiter'
    },

   /* permissions: {

        manageProducts: {
            type: Boolean,
            default: false
        },

        manageOrders: {
            type: Boolean,
            default: false
        },

        managePayments: {
            type: Boolean,
            default: false
        },

        manageStaff: {
            type: Boolean,
            default: false
        },

        viewReports: {
            type: Boolean,
            default: false
        }

    },*/

    status: {
        type: String,
        enum: ['active', 'inactive', 'pending'],
        default: 'active'
    },

    invitedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null
    },

    joinedAt: {
        type: Date,
        default: null
    }

}, {
    timestamps: true
});


// Prevent duplicate membership
restaurantMemberSchema.index(
    { restaurant: 1, user: 1 },
    { unique: true }
);


module.exports = mongoose.model(
    'RestaurantMember',
    restaurantMemberSchema
);