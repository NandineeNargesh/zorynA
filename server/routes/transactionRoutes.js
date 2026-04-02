const express = require('express');
const router = express.Router();
// Yaad rakhiye: Model file ka naam bhi 'Transaction' kar dena
const Transaction = require('../models/Transaction'); 

router.get('/test', (req, res) => {
    res.send("Finance Router is working!");
});

// Create Transaction Route
router.post('/create', async (req, res) => {
    console.log("POST /create HIT", req.body);
    try {
        const transaction = new Transaction(req.body);
        const saved = await transaction.save();
        res.status(201).json(saved);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// List Transactions Route
router.get('/list', async (req, res) => {
    try {
        const transactions = await Transaction.find().sort({ createdAt: -1 });
        res.json(transactions);
    } catch (err) {
        res.status(500).json({ error: "Could not fetch transactions" });
    }
});

module.exports = router;