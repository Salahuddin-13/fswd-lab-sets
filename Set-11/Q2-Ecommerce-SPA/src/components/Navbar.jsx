import React from 'react';

const Navbar = ({ username, cartCount }) => (
  <nav className="navbar">
    <div className="brand">TechMart</div>
    <div className="nav-right">
      <span>{`Hello, ${username}!`}</span>
      <span className="cart-pill">{`Cart (${cartCount})`}</span>
    </div>
  </nav>
);

export default Navbar;
