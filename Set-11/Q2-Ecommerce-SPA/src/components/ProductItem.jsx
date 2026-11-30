import React from 'react';

const ProductItem = ({ product, onAdd }) => {
  const { title, price, discount, imgUrl } = product;

  return (
    <div className="card">
      <img src={imgUrl} alt={title} className="card-img" />
      <div className="card-body">
        <h3>{title}</h3>
        <p className="prices">
          <span className="final">${(price - (price * discount) / 100).toFixed(2)}</span>
          <span className="orig">${price.toFixed(2)}</span>
        </p>
        <button type="button" onClick={() => onAdd(product)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductItem;
