import React, { Component } from 'react';
import ProductItem from './ProductItem.jsx';

class ProductList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      items: [
        {
          id: 1,
          title: 'Noise-Canceling Earbuds',
          price: 90,
          discount: 20,
          imgUrl: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=500&q=80',
        },
        {
          id: 2,
          title: '4K USB-C Monitor',
          price: 350,
          discount: 15,
          imgUrl: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=500&q=80',
        },
      ],
    };
  }

  render() {
    return (
      <div className="grid">
        {this.state.items.map((item) => (
          <ProductItem key={item.id} product={item} onAdd={this.props.onAdd} />
        ))}
      </div>
    );
  }
}

export default ProductList;
