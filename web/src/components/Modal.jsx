import React from 'react';

function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0,0,0,0.5)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <div style={{
        background: 'white',
        padding: '25px',
        borderRadius: '12px',
        minWidth: '280px'
      }}>
        {children}

        <button onClick={onClose} style={{ marginTop: '15px' }}>
          Close
        </button>
      </div>
    </div>
  );
}

export default Modal;