import React from 'react';
import ProductDetails from './components/ProductDetails.jsx';

// Parent component passing product details to child via props
function App() {
  const products = [
    {
      id: 1,
      name: 'UltraBook Pro 14',
      brand: 'ApexTech',
      price: 1199,
      inStock: true,
      specs: '16GB RAM, 512GB NVMe SSD, 14" OLED Display',
    },
    {
      id: 2,
      name: 'Mechanical KeyPad 75%',
      brand: 'KeyCraft',
      price: 149,
      inStock: false,
      specs: 'Hot-swappable tactile switches, RGB backlight, USB-C',
    },
  ];

  return (
    <div style={{ fontFamily: 'Segoe UI, sans-serif', maxWidth: '800px', margin: '40px auto', padding: '0 20px' }}>
      <h1>Product Catalog (Parent &rarr; Child Props)</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
        {products.map((item) => (
          <ProductDetails
            key={item.id}
            name={item.name}
            brand={item.brand}
            price={item.price}
            inStock={item.inStock}
            specs={item.specs}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
