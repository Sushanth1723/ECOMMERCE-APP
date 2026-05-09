const express = require('express');

const bcrypt = require('bcryptjs');

const jwt = require('jsonwebtoken');

const { users } = require('../data');

const router = express.Router();

router.post('/register', async (req, res) => {

  const { name, email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = {
    id: users.length + 1,
    name,
    email,
    password: hashedPassword,
    role: 'user'
  };

  users.push(user);

  res.json(user);
});

router.post('/login', async (req, res) => {

  const { email, password } = req.body;

  const user = users.find(
    (u) => u.email === email
  );

  if (
    user &&
    await bcrypt.compare(password, user.password)
  ) {

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role
      },
      'mysecretkey'
    );

    res.json({
      token,
      role: user.role
    });

  } else {

    res.status(401).json({
      message: 'Invalid Credentials'
    });

  }
});

module.exports = router;