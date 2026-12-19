import React from 'react';
import Login from './login.jsx';
import CustomerDashboard from './pages/CustomerDashboard.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';

function App() {
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const token = localStorage.getItem('token');
  const path = window.location.pathname;

  if (path === '/admin' && token && user?.role === 'admin') {
    return <AdminDashboard />;
  }

  if (path === '/customer' && token && user?.role === 'customer') {
    return <CustomerDashboard />;
  }

  return <Login />;
}

export default App;