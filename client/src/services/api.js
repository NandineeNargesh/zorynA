import axios from 'axios';

// The baseURL points to your backend index.js routes
const API = axios.create({
    baseURL: 'http://localhost:5000/api',
});

// GET: To fulfill the Account Manager and Analyst stories (viewing data)
export const fetchContracts = () => API.get('/contracts/list');

// POST: To fulfill the Contract Manager and Sales stories (saving data)
export const createContract = (contractData) => API.post('/contracts/create', contractData);