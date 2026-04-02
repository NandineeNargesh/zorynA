import axios from 'axios';

// The baseURL points to your backend index.js routes
const API = axios.create({
    baseURL: 'http://localhost:5000/api',
});

// GET: Zoryn Requirement - Transactions ki list mangwana
export const fetchTransactions = () => API.get('/transactions/list');

// POST: Zoryn Requirement - Nayi Transaction (Income/Expense) save karna
export const createTransaction = (transactionData) => API.post('/transactions/create', transactionData);