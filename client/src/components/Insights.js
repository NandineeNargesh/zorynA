import React from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Lightbulb, TrendingDown, AlertCircle } from 'lucide-react';

const Insights = ({ data }) => {
    // Data transform for Pie Chart
    const categoryData = [
        { name: 'Food', value: data.filter(t => t.category === 'Food').reduce((a, b) => a + b.amount, 0) },
        { name: 'Rent', value: data.filter(t => t.category === 'Rent').reduce((a, b) => a + b.amount, 0) },
        { name: 'Shopping', value: data.filter(t => t.category === 'Shopping').reduce((a, b) => a + b.amount, 0) },
        { name: 'Salary', value: data.filter(t => t.category === 'Salary').reduce((a, b) => a + b.amount, 0) },
    ].filter(item => item.value > 0);

    const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444'];

    return (
        <div className="p-8 w-full max-w-6xl space-y-8">
            <h1 className="text-3xl font-bold text-gray-800">Financial Insights</h1>

            {/* Smart Observations Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-emerald-50 p-6 rounded-[2rem] border border-emerald-100 flex items-start gap-4">
                    <Lightbulb className="text-emerald-600" size={24} />
                    <div>
                        <p className="font-bold text-emerald-900">Highest Spending</p>
                        <p className="text-sm text-emerald-700">You spent the most on **Food** this month.</p>
                    </div>
                </div>
                <div className="bg-blue-50 p-6 rounded-[2rem] border border-blue-100 flex items-start gap-4">
                    <TrendingDown className="text-blue-600" size={24} />
                    <div>
                        <p className="font-bold text-blue-900">Savings Potential</p>
                        <p className="text-sm text-blue-700">Reducing entertainment by 10% could save you ₹2,000.</p>
                    </div>
                </div>
                <div className="bg-amber-50 p-6 rounded-[2rem] border border-amber-100 flex items-start gap-4">
                    <AlertCircle className="text-amber-600" size={24} />
                    <div>
                        <p className="font-bold text-amber-900">Budget Alert</p>
                        <p className="text-sm text-amber-700">You are close to your Rent budget limit.</p>
                    </div>
                </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
                    <h3 className="font-bold text-gray-800 mb-6">Spending Breakdown</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={categoryData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                                    {categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
                    <h3 className="font-bold text-gray-800 mb-6">Category Comparison</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={categoryData}>
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="value" fill="#3b82f6" radius={[10, 10, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Insights;