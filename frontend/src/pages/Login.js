import React, { useState } from 'react';

import axios from 'axios';

import { useNavigate } from 'react-router-dom';

function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [message, setMessage] = useState('');

  const changeHandler = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  const submitHandler = async (e) => {

    e.preventDefault();

    try {

      const { data } = await axios.post(
        'http://localhost:5000/api/users/login',
        formData
      );

      localStorage.setItem('token', data.token);

      localStorage.setItem('role', data.role);

      alert('Login Successful');

      navigate('/');

    } catch (error) {

      setMessage('Invalid Email or Password');

    }
  };

  return (

    <div style={{ padding: '30px' }}>

      <h1>Login</h1>

      <form onSubmit={submitHandler}>

        <input
          type='email'
          name='email'
          placeholder='Enter Email'
          value={formData.email}
          onChange={changeHandler}
          required
          style={{
            display: 'block',
            marginBottom: '10px',
            padding: '10px',
            width: '250px'
          }}
        />

        <input
          type='password'
          name='password'
          placeholder='Enter Password'
          value={formData.password}
          onChange={changeHandler}
          required
          style={{
            display: 'block',
            marginBottom: '10px',
            padding: '10px',
            width: '250px'
          }}
        />

        <button
          type='submit'
          style={{
            padding: '10px 20px',
            cursor: 'pointer'
          }}
        >
          Login
        </button>

      </form>

      {
        message && (
          <p style={{ color: 'red' }}>
            {message}
          </p>
        )
      }

    </div>
  );
}

export default Login;