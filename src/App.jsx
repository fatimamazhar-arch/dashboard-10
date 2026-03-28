import React, { useState } from 'react';
import './index.css';

function App() {
  const [activeTab, setActiveTab] = useState('Profile');

  const renderContent = () => {
    switch (activeTab) {
      case 'Profile':
        return (
          <div>
            <p><strong>Name:</strong> Hamdan Abid</p>
            <p><strong>Email:</strong> hamdan@example.com</p>
          </div>
        );
      case 'Settings':
        return (
          <div>
            <label>
              <input type="checkbox" /> Notifications Enabled
            </label>
            <p><button style={{marginTop: '10px'}}>Change Password</button></p>
          </div>
        );
      case 'Orders':
        return (
          <ul>
            <li>Order #1042 - Delivered</li>
            <li>Order #1085 - Processing</li>
          </ul>
        );
      default:
        return null;
    }
  };

  return (
    <div className="dashboard">
      <h2>User Dashboard</h2>
      
      <div className="tabs">
        {['Profile', 'Settings', 'Orders'].map((tab) => (
          <button
            key={tab}
            className={activeTab === tab ? 'active' : ''}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="content">
        {renderContent()}
      </div>
    </div>
  );
}

export default App;