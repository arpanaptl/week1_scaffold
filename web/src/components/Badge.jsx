import React from 'react';

function Badge({ children, color = '#4f46e5' }) {
  return (
    <span style={{
      display: 'inline-block',
      padding: '5px 10px',
      background: color,
      color: 'white',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: 'bold'
    }}>
      {children}
    </span>
  );
}

export default Badge;