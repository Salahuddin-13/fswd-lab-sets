import React, { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import ProductList from './components/ProductList.jsx';

function App() {
  const [cartCount, setCartCount] = useState(0);
  const username = 'Salahuddin';

  const headerTemplate = (
    <header className="hero">
      <h1>TechMart Storefront</h1>
      <p>{`Hello, ${username}! Enjoy instant savings on top gadgets.`}</p>
    </header>
  );

  return (
    <div>
      <Navbar username={username} cartCount={cartCount} />
      {headerTemplate}
      <ProductList onAdd={() => setCartCount((c) => c + 1)} />
    </div>
  );
}

export default App;
