const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
    title: { type: String, required: true }, // Transaction ka naam (e.g., Office Rent)
    description: String,
    amount: { type: Number, default: 0, required: true }, // Paisa kitna hai
    category: { 
        type: String, 
        enum: ['Food', 'Rent', 'Salary', 'Entertainment', 'Shopping', 'Other'], 
        default: 'Other' 
    }, // Spending breakdown ke liye
    type: { 
        type: String, 
        enum: ['Income', 'Expense'], 
        required: true 
    }, // Income hai ya Expense
    date: { type: Date, default: Date.now }, // Transaction ki date
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Transaction', transactionSchema);