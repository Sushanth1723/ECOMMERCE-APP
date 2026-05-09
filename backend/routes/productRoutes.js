const express = require('express');

const { products } = require('../data');

const router = express.Router();

router.get('/', (req, res) => {

  res.json(products);

});

router.post('/', (req, res) => {

  const product = {
    id: products.length + 1,
    ...req.body
  };

  products.push(product);

  res.json(product);
});

module.exports = router;