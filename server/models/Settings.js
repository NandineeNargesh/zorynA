const mongoose = require('mongoose');

const SettingsSchema = new mongoose.Schema({
    id: { type: String, default: "user_preference" },
    currency: { type: String, default: "INR" }, // Finance Dashboard ke liye
    darkMode: { type: Boolean, default: false }, // UI enhancement
    notificationsEnabled: { type: Boolean, default: true }
});

module.exports = mongoose.model('Settings', SettingsSchema);