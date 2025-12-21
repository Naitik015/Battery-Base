import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/models',
  headers: {
    'Content-Type': 'application/json'
  }
});

export const getProducts = () => API.get('/products');
export const createOrder = (orderData) => API.post('/orders', orderData);
