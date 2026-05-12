// require Mongoose
const mongoose = require('mongoose');

// Define a schema
const AppUserSchema = new mongoose.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true }
});

// compiling model from Schema
const AppUser = mongoose.model('appUsers', AppUserSchema);

module.exports = AppUser;