// Dashboard Page
import React from 'react';

const Dashboard: React.FC = () => {
  return (
    <div className="dashboard">
      <h2>Dashboard</h2>
      <div className="grid grid-3">
        <div className="card">
          <h3>Total Patients</h3>
          <p className="stat">156</p>
        </div>
        <div className="card">
          <h3>Today's Appointments</h3>
          <p className="stat">12</p>
        </div>
        <div className="card">
          <h3>AI Insights</h3>
          <p className="stat">3</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
