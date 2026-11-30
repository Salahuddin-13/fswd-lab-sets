import React from 'react';

// Stateless ProductItem component using JSX attributes & discount expression
const ProductItem = ({ product, onAddToCart }) => {
  const { name, price, discountPercent, image, category } = product;

  return (
    <div className="product-item">
      <img src={image} alt={name} className="product-img" />
      <div className="product-info">
        <span className="category">{category}</span>
        <h3>{name}</h3>
        <div className="pricing">
          <span className="discounted-price">
            ${(price - (price * discountPercent) / 100).toFixed(2)}
          </span>
          <span className="original-price">${price.toFixed(2)}</span>
          <span className="discount-tag">{`${discountPercent}% OFF`}</span>
        </div>
        <button type="button" onClick={() => onAddToCart(product)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductItem;
