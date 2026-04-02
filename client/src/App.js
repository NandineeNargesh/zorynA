import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import TransactionForm from './components/TransactionForm'; 
import TransactionList from './components/TransactionList';
import Settings from './components/Settings';

function App() {
  // View state: Konsa page dikhana hai
  const [view, setView] = useState('list');
  
  // Zoryn Requirement: Role-based UI (Admin ya Viewer)
  const [role, setRole] = useState('Admin'); 

  const renderMainContent = () => {
    switch(view) {
      case 'create': 
        // Agar role 'Admin' hai tabhi form dikhao, warna List par bhej do
        return role === 'Admin' ? <TransactionForm /> : <TransactionList role="Viewer" />;
      case 'settings': 
        return <Settings />;
      case 'list':
      default: 
        return <TransactionList role={role} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#f0f4f1]">
      {/* Sidebar mein setView pass kiya hai taaki hum navigation kar sakein */}
      <Sidebar setView={setView} currentView={view} />
      
      <div className="flex-1 ml-[320px] p-8">
        {/* Role Switcher Toggle (Optional but good for demo) */}
        <div className="mb-4 flex justify-end">
           <label className="mr-2 font-bold">Current Mode:</label>
           <select 
             value={role} 
             onChange={(e) => setRole(e.target.value)}
             className="p-2 border rounded bg-white shadow-sm"
           >
             <option value="Admin">Admin (Can Edit)</option>
             <option value="Viewer">Viewer (Read Only)</option>
           </select>
        </div>

        {renderMainContent()}
      </div>
    </div>
  );
}

export default App;