import React, { useEffect, useState } from 'react';

import axios from 'axios';

function Home() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {

    const { data } = await axios.get(
      'http://localhost:5000/api/products'
    );

    setProducts(data);
  };

  const addToCart = (product) => {

    let cart = JSON.parse(
      localStorage.getItem('cart')
    ) || [];

    cart.push(product);

    localStorage.setItem(
      'cart',
      JSON.stringify(cart)
    );

    alert('Added To Cart');
  };

  return (
    <div>

      <h1>Products</h1>

      {
        products.map((product) => (

          <div key={product._id}>

            <img
              src={product.image}
              width='200'
              alt=''
            />

            <h3>{product.name}</h3>

            <p>${product.price}</p>

            <button
              onClick={() => addToCart(product)}
            >
              Add To Cart
            </button>

          </div>
        ))
      }

    </div>
  );
}

export default Home;