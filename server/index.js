require("dotenv").config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// 🔹 MongoDB Connection (Naya DB: FinanceZorynDB)
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Finance DB Connected"))
  .catch((err) => console.error("❌ Mongo Error", err));

// 🔹 Transaction Model (Finance ke liye)
const TransactionSchema = new mongoose.Schema({
  description: String,   // Kya kharch kiya
  amount: Number,        // Kitna kharch kiya
  category: String,      // Food, Rent, etc.
  type: String,          // Income ya Expense
  date: { type: Date, default: Date.now }
}, { timestamps: true });

const Transaction = mongoose.model('Transaction', TransactionSchema);

// 🔹 ROUTES

// 1. Create Transaction
app.post('/api/transactions/create', async (req, res) => {
  try {
    const transaction = new Transaction(req.body);
    await transaction.save();
    res.status(201).json({ message: 'Transaction Saved', transaction });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. List Transactions
app.get('/api/transactions/list', async (req, res) => {
    try {
        const transactions = await Transaction.find().sort({ createdAt: -1 });
        res.status(200).json(transactions);
    } catch (error) {
        res.status(500).json({ message: "Error fetching data" });
    }
});

// 🔹 START SERVER
app.listen(5000, () => {
  console.log('🚀 Finance Server running on port 5000');
});