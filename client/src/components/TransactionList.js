import React, { useEffect, useState } from 'react';
import { fetchTransactions } from '../services/api'; // Naya function name
import { 
  ArrowUpCircle, 
  ArrowDownCircle, 
  Search, 
  TrendingUp, 
  CheckCircle, 
  PieChart, 
  ShieldCheck,
  Trash2
} from 'lucide-react';

const TransactionList = ({ role }) => {
    const [transactions, setTransactions] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        const getTransactions = async () => {
            try {
                const response = await fetchTransactions();
                setTransactions(response.data);
            } catch (error) {
                console.error("Error fetching transactions", error);
            }
        };
        getTransactions();
    }, []); 

    // Zoryn Filter Logic: Search transactions by title or category
    const displayData = transactions.filter(t => {
        const matchesSearch = t.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                             t.category.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesSearch;
    });

    // Calculations for KPI Cards
    const totalIncome = displayData.filter(t => t.type === 'Income').reduce((a, c) => a + (Number(c.amount) || 0), 0);
    const totalExpense = displayData.filter(t => t.type === 'Expense').reduce((a, c) => a + (Number(c.amount) || 0), 0);
    const balance = totalIncome - totalExpense;

    return (
        <div className="p-8 w-full max-w-6xl">
            {/* Header Section */}
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Finance Overview</h1>
                    <p className="text-gray-500 font-medium">
                        {role === 'Admin' ? 'Managing and tracking all financial activities' : 'Viewing real-time financial insights'}
                    </p>
                </div>
                
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input 
                        type="text"
                        placeholder="Search transactions..."
                        className="pl-10 pr-4 py-2 bg-white rounded-xl border-none shadow-sm focus:ring-2 focus:ring-emerald-500 outline-none w-64"
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {/* KPI CARDS: Total Balance, Income, Expenses */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                <div className="bg-white rounded-[2.5rem] p-8 flex flex-col items-center justify-center text-center shadow-sm h-48">
                    <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center mb-3 text-blue-600 font-bold">
                        {displayData.length}
                    </div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Total Entries</p>
                </div>

                <div className="bg-white rounded-[2.5rem] p-8 flex flex-col items-center justify-center text-center shadow-sm h-48">
                    <div className="w-14 h-14 rounded-full bg-emerald-50 flex items-center justify-center mb-3">
                        <TrendingUp size={24} className="text-emerald-600" />
                    </div>
                    <h2 className="text-lg font-black text-gray-800">₹{balance.toLocaleString()}</h2>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Net Balance</p>
                </div>

                <div className="bg-white rounded-[2.5rem] p-8 flex flex-col items-center justify-center text-center shadow-sm h-48 border-b-4 border-emerald-400">
                    <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center mb-3">
                        <ArrowUpCircle size={24} className="text-emerald-600" />
                    </div>
                    <h2 className="text-lg font-black text-emerald-600">₹{totalIncome.toLocaleString()}</h2>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Income</p>
                </div>

                <div className="bg-white rounded-[2.5rem] p-8 flex flex-col items-center justify-center text-center shadow-sm h-48 border-b-4 border-red-400">
                    <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center mb-3">
                        <ArrowDownCircle size={24} className="text-red-600" />
                    </div>
                    <h2 className="text-lg font-black text-red-600">₹{totalExpense.toLocaleString()}</h2>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Expenses</p>
                </div>
            </div>

            {/* Transactions List Table */}
            <div className="grid grid-cols-1 gap-4">
                {displayData.map((item) => (
                    <div key={item._id} className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-all">
                        <div className="flex items-center gap-4 flex-1">
                            <div className={`p-3 rounded-2xl ${item.type === 'Income' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                                {item.type === 'Income' ? <ArrowUpCircle size={24} /> : <ArrowDownCircle size={24} />}
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-800 text-lg">{item.title}</h3>
                                <p className="text-sm text-gray-400">{item.category} | {new Date(item.date).toLocaleDateString()}</p>
                            </div>
                        </div>

                        {/* Middle Info: Role Based UI Check */}
                        <div className="flex-1 flex justify-center">
                            <span className="px-4 py-1 bg-gray-100 rounded-full text-[10px] font-bold uppercase text-gray-500">
                                {item.type}
                            </span>
                        </div>

                        <div className="flex items-center gap-8 flex-1 justify-end">
                            <div className="text-right">
                                <p className="text-xs font-bold text-gray-400 uppercase">Amount</p>
                                <p className={`font-bold text-lg ${item.type === 'Income' ? 'text-emerald-600' : 'text-red-600'}`}>
                                    {item.type === 'Income' ? '+' : '-'} ₹{item.amount?.toLocaleString()}
                                </p>
                            </div>
                            
                            {/* RBAC: Only Admin can delete/edit */}
                            {role === 'Admin' && (
                                <button className="p-2 text-gray-300 hover:text-red-500 transition-colors">
                                    <Trash2 size={20} />
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TransactionList;