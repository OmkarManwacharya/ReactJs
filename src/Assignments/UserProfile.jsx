import React from 'react';

const UserProfile = ({ name, role, bio }) => {
  const cardStyle = {
    border: '1px solid #e0e0e0',
    borderRadius: '12px',
    padding: '20px',
    width: '280px',
    fontFamily: 'Arial, sans-serif',
    boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
    backgroundColor: '#ffffff',
    margin: '15px'
  };

  return (
    <div style={cardStyle}>
      <h2 style={{ color: '#2c3e50', margin: '0 0 5px 0' }}>{name}</h2>
      <p style={{ color: '#3498db', fontWeight: 'bold', margin: '0 0 15px 0' }}>{role}</p>
      <p style={{ color: '#7f8c8d', fontSize: '14px', lineHeight: '1.4' }}>{bio}</p>
    </div>
  );
};

export default UserProfile;