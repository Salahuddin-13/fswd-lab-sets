import React, { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import ProductList from './components/ProductList.jsx';

function App() {
  const [cartCount, setCartCount] = useState(0);
  const username = 'Salahuddin';

  // Header created using JSX template
  const appHeader = (
    <header className="hero-header">
      <h1>Welcome to ShopSphere</h1>
      <p>{`Hello, ${username}! Explore today's exclusive discounted deals.`}</p>
    </header>
  );

  const handleAddToCart = () => {
    setCartCount((prev) => prev + 1);
  };

  return (
    <div className="app-container">
      <Navbar username={username} cartCount={cartCount} />
      {appHeader}
      <main>
        <ProductList onAddToCart={handleAddToCart} />
      </main>
    </div>
  );
}

export default App;
