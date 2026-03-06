const mongoose = require('mongoose');

const User1Schema = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    address: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('user1', User1Schema);
