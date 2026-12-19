import React from 'react';

function AdminDashboard() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial' }}>
      <h1>Admin Dashboard</h1>
      <h2>Welcome, {user.name || 'Admin'}!</h2>
      <p>Admin panel is ready.</p>
      <button onClick={() => {
        localStorage.clear();
        window.location.href = '/';
      }}>
        Logout
      </button>
    </div>
  );
}

export default AdminDashboard;
