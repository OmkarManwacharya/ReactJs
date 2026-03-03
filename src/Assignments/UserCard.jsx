import React from 'react';

// We catch the "props" object as an argument
const UserCard = (props) => {
  return (
    <div style={{
      border: '1px solid #ccc',
      borderRadius: '8px',
      padding: '15px',
      margin: '10px',
      backgroundColor: '#f9f9f9'
    }}>
      {/* Accessing data via props.propertyName */}
      <h3>Name: {props.name}</h3>
      <p>Role: {props.role}</p>
    </div>
  );
};

export default UserCard;