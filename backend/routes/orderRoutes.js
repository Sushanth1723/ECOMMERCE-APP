const express = require('express');

const { orders } = require('../data');

const router = express.Router();

router.post('/', (req, res) => {

  const order = {
    id: orders.length + 1,
    items: req.body.items,
    totalAmount: req.body.totalAmount
  };

  orders.push(order);

  res.json(order);
});

module.exports = router;