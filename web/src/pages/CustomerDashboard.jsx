import React from 'react';

function CustomerDashboard() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial' }}>
      <h1>Customer Dashboard</h1>
      <h2>Welcome, {user.name || 'Customer'}!</h2>
      <p>Your account is active.</p>
      <button onClick={() => {
        localStorage.clear();
        window.location.href = '/';
      }}>
        Logout
      </button>
    </div>
  );
}

export default CustomerDashboard;
