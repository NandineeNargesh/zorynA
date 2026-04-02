import React, { useState } from 'react';
import { createTransaction } from '../services/api'; // Naya function name
import { Save, XCircle, CreditCard, DollarSign, Calendar, Tag } from 'lucide-react';

const TransactionForm = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        amount: '',      // Pehle contractValue tha
        type: 'Expense', // Income ya Expense
        category: 'Food',
        date: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.title || !formData.amount || !formData.date) {
            alert("Please fill in the Required fields (Title, Amount, and Date)");
            return;
        }

        try {
            const response = await createTransaction(formData);
            if(response.status === 201) {
                alert("Transaction recorded successfully!");
                setFormData({ title: '', description: '', amount: '', type: 'Expense', category: 'Food', date: '' });
            }
        } catch (error) {
            console.error("Submission failed", error);
            alert("Failed to save. Check terminal for details.");
        }
    };

    return (
        <div className="ml-24 p-8 w-full max-w-4xl">
            {/* Header section updated for Finance */}
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 mb-6 flex justify-between items-center">
                <div className="flex items-center gap-4">
                    <div className="bg-emerald-100 p-4 rounded-full text-emerald-600">
                        <CreditCard size={32} />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">Add Transaction</h1>
                        <p className="text-gray-400 text-sm">Log your income or expenses to track your budget</p>
                    </div>
                </div>
                <div className="flex gap-3">
                    <button type="button" className="flex items-center gap-2 px-6 py-2 bg-gray-100 rounded-xl font-semibold text-gray-600 hover:bg-gray-200 transition">
                        <XCircle size={18} /> Discard
                    </button>
                    <button 
                        onClick={handleSubmit}
                        className="flex items-center gap-2 px-6 py-2 bg-black rounded-xl font-semibold text-white hover:bg-gray-800 transition"
                    >
                        <Save size={18} /> Save Entry
                    </button>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* General Details Section */}
                <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 space-y-6">
                    <h3 className="text-lg font-bold text-gray-800 border-b pb-2">Basic Info</h3>
                    
                    <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Transaction Title</label>
                        <input 
                            type="text" 
                            className="w-full bg-gray-50 border-none rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                            placeholder="e.g. Monthly Grocery"
                            value={formData.title}
                            onChange={(e) => setFormData({...formData, title: e.target.value})}
                            required 
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Category</label>
                        <select 
                            className="w-full bg-gray-50 border-none rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none appearance-none"
                            value={formData.category}
                            onChange={(e) => setFormData({...formData, category: e.target.value})}
                        >
                            <option value="Food">Food</option>
                            <option value="Rent">Rent</option>
                            <option value="Salary">Salary</option>
                            <option value="Shopping">Shopping</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                </div>

                {/* Financials Section */}
                <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 space-y-6">
                    <h3 className="text-lg font-bold text-gray-800 border-b pb-2">Amount & Type</h3>
                    
                    <div>
                        <label className="text-xs font-bold text-gray-400 uppercase mb-2 flex items-center gap-1">
                            <DollarSign size={14} /> Amount
                        </label>
                        <input 
                            type="number" 
                            className="w-full bg-gray-50 border-none rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                            placeholder="0.00"
                            value={formData.amount}
                            onChange={(e) => setFormData({...formData, amount: e.target.value})}
                            required
                        />
                    </div>

                    <div>
                        <label className="text-xs font-bold text-gray-400 uppercase mb-2 flex items-center gap-1">
                            <Calendar size={14} /> Transaction Date
                        </label>
                        <input 
                            type="date" 
                            className="w-full bg-gray-50 border-none rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                            value={formData.date}
                            onChange={(e) => setFormData({...formData, date: e.target.value})}
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Transaction Type</label>
                        <div className="flex gap-4">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="radio" name="type" value="Income" checked={formData.type === 'Income'} onChange={(e) => setFormData({...formData, type: 'Income'})} />
                                <span className="text-sm font-semibold">Income</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="radio" name="type" value="Expense" checked={formData.type === 'Expense'} onChange={(e) => setFormData({...formData, type: 'Expense'})} />
                                <span className="text-sm font-semibold">Expense</span>
                            </label>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default TransactionForm;