const mongoose = require('mongoose')

const RoleSchema = mongoose.Schema({

    name: {
        type: String,
        required: true,

    },
    email: {
        type: String,
        required: "please enter your email Id",
        unique: true,
        min: 10,
        max: 50

    },
    phone: {
        type: String,
        required: 'please enter your phone number',
        min: 10,
        max: 12
    },
    city: {
        type: String,
        required: true,
        min: 3,
        max: 30
    },

    image: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['Admin', 'User'],
        default: 'User',
    }
}, {
    timestamps: true
})

module.exports = mongoose.model('rolebaseauth', RoleSchema)