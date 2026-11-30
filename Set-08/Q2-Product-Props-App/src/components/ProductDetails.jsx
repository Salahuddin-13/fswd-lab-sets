import React from 'react';

// Child component receiving product details via props
const ProductDetails = ({ name, brand, price, inStock, specs }) => {
  return (
    <div
      style={{
        border: '1px solid #cbd5e1',
        borderRadius: '12px',
        padding: '20px',
        backgroundColor: '#ffffff',
        boxShadow: '0 6px 16px rgba(15, 23, 42, 0.06)',
      }}
    >
      <span style={{ color: '#6366f1', fontWeight: 700, fontSize: '0.8rem' }}>{brand}</span>
      <h2 style={{ margin: '6px 0' }}>{name}</h2>
      <p style={{ fontSize: '1.2rem', fontWeight: 700, color: '#16a34a' }}>${price}</p>
      <p>{specs}</p>
      <p style={{ fontWeight: 600, color: inStock ? '#2563eb' : '#dc2626' }}>
        {inStock ? 'In Stock' : 'Out of Stock'}
      </p>
    </div>
  );
};

export default ProductDetails;
