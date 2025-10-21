// src/components/Navbar.jsx
import React from 'react';

function Navbar() {
  return (
    <nav style={{
      backgroundColor: '#333',
      color: '#fff',
      padding: '10px 20px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{ fontWeight: 'bold', fontSize: '20px' }}>FaceRecog</div>
      <div>
        <a href="#home" style={{ color: '#fff', margin: '0 10px', textDecoration: 'none' }}>Home</a>
        <a href="#upload" style={{ color: '#fff', margin: '0 10px', textDecoration: 'none' }}>Upload</a>
        <a href="#webcam" style={{ color: '#fff', margin: '0 10px', textDecoration: 'none' }}>Webcam</a>
      </div>
    </nav>
  );
}

export default Navbar;
