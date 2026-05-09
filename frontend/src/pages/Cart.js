import React from 'react';

function Cart() {

  const cart = [
    {
      id: 1,
      name: 'Laptop',
      price: 800
    },
    {
      id: 2,
      name: 'Headphones',
      price: 100
    }
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h1>Cart</h1>

      {cart.map((item) => (
        <div
          key={item.id}
          style={{
            border: '1px solid gray',
            margin: '10px',
            padding: '10px'
          }}
        >
          <h3>{item.name}</h3>
          <p>${item.price}</p>
        </div>
      ))}

    </div>
  );
}

export default Cart;