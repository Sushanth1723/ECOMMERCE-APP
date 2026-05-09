const users = [];

const products = [

  {
    id: 1,
    name: 'Laptop',
    price: 800,
    image: '/products/laptop.jpg',
    description: 'Gaming Laptop',
    stock: 5
  },

  {
    id: 2,
    name: 'Headphones',
    price: 100,
    image: '/products/headphones.jpg',
    description: 'Wireless Headphones',
    stock: 10
  },

  {
    id: 3,
    name: 'Smart Phone',
    price: 500,
    image: '/products/phone.jpg',
    description: 'Android Smart Phone',
    stock: 8
  }

];

const orders = [];

module.exports = {
  users,
  products,
  orders
};