import React, { Component } from 'react';
import ProductItem from './ProductItem.jsx';

// Class-based ProductList component
class ProductList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      products: [
        {
          id: 1,
          name: 'Wireless Mechanical Keyboard',
          category: 'Electronics',
          price: 120,
          discountPercent: 15,
          image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=500&q=80',
        },
        {
          id: 2,
          name: 'Minimalist Smart Watch',
          category: 'Wearables',
          price: 200,
          discountPercent: 20,
          image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80',
        },
        {
          id: 3,
          name: 'Studio Running Sneakers',
          category: 'Footwear',
          price: 95,
          discountPercent: 10,
          image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80',
        },
      ],
    };
  }

  render() {
    return (
      <section id="products" className="product-grid">
        {this.state.products.map((product) => (
          <ProductItem
            key={product.id}
            product={product}
            onAddToCart={this.props.onAddToCart}
          />
        ))}
      </section>
    );
  }
}

export default ProductList;
