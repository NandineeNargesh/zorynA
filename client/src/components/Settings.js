import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Settings = () => {
    const [config, setConfig] = useState({
        notificationsEnabled: true,
        darkMode: false, // Contract renewal ki jagah Dark Mode feature
        currency: 'INR'
    });

    useEffect(() => {
        axios.get('http://localhost:5000/api/settings')
            .then(res => setConfig(res.data))
            .catch(err => console.error("Settings Load Error:", err));
    }, []);

    const handleToggle = async (field) => {
        const updatedConfig = { ...config, [field]: !config[field] };
        setConfig(updatedConfig);
        await axios.post('http://localhost:5000/api/settings/update', updatedConfig);
    };

    return (
        <div className="p-8 w-full max-w-4xl">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Finance Settings</h1>
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 space-y-6">
                
                {/* Notification Toggle */}
                <div className="flex justify-between items-center border-b pb-6">
                    <div>
                        <p className="font-bold text-gray-800 text-lg">Transaction Alerts</p>
                        <p className="text-sm text-gray-400">Receive alerts for high-value expenses</p>
                    </div>
                    <button 
                        onClick={() => handleToggle('notificationsEnabled')}
                        className={`w-14 h-7 rounded-full transition-colors relative ${config.notificationsEnabled ? 'bg-emerald-500' : 'bg-gray-300'}`}
                    >
                        <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${config.notificationsEnabled ? 'left-8' : 'left-1'}`}></div>
                    </button>
                </div>

                {/* Dark Mode Toggle */}
                <div className="flex justify-between items-center border-b pb-6">
                    <div>
                        <p className="font-bold text-gray-800 text-lg">Dark Interface</p>
                        <p className="text-sm text-gray-400">Switch between light and dark dashboard theme</p>
                    </div>
                    <button 
                        onClick={() => handleToggle('darkMode')}
                        className={`w-14 h-7 rounded-full transition-colors relative ${config.darkMode ? 'bg-emerald-500' : 'bg-gray-300'}`}
                    >
                        <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${config.darkMode ? 'left-8' : 'left-1'}`}></div>
                    </button>
                </div>

                {/* Currency Selection */}
                <div className="flex justify-between items-center">
                    <div>
                        <p className="font-bold text-gray-800 text-lg">Default Currency</p>
                        <p className="text-sm text-gray-400">Set the preferred currency for reports</p>
                    </div>
                    <select 
                        className="bg-gray-100 border-none rounded-xl p-2 font-bold text-center"
                        value={config.currency}
                        onChange={(e) => setConfig({...config, currency: e.target.value})}
                    >
                        <option value="INR">INR (₹)</option>
                        <option value="USD">USD ($)</option>
                        <option value="EUR">EUR (€)</option>
                    </select>
                </div>
            </div>
        </div>
    );
};

export default Settings;