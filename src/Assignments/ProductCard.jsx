import React from 'react';

const ProductCard = ({ name, price, description, category }) => {
  const cardStyle = {
    border: '1px solid #ddd',
    borderRadius: '12px',
    padding: '20px',
    width: '250px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    backgroundColor: '#fff',
    textAlign: 'left'
  };

  const badgeStyle = {
    fontSize: '12px',
    color: '#007bff',
    textTransform: 'uppercase',
    fontWeight: 'bold'
  };

  return (
    <div style={cardStyle}>
      <span style={badgeStyle}>{category}</span>
      <h2 style={{ margin: '10px 0' }}>{name}</h2>
      <p style={{ color: '#555', fontSize: '14px' }}>{description}</p>
      <h3 style={{ color: '#2ecc71' }}>${price}</h3>
      <button style={{
        width: '100%',
        padding: '10px',
        backgroundColor: '#333',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer'
      }}>
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;