import React from 'react';

// Functional Navbar component using ES6 template literals
const Navbar = ({ username, cartCount }) => {
  const greeting = `Hello, ${username}!`;

  return (
    <nav className="navbar">
      <div className="brand">ShopSphere</div>
      <ul className="nav-links">
        <li><a href="#products">Products</a></li>
        <li><a href="#deals">Deals</a></li>
        <li><span className="greeting">{greeting}</span></li>
        <li><span className="cart-badge">Cart: {cartCount}</span></li>
      </ul>
    </nav>
  );
};

export default Navbar;
