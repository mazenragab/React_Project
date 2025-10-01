
import axios from "axios";

const API_URL = "http://localhost:3001/api/cart";

export const getCart = (token) =>
  axios.get(API_URL, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const addToCart = (token, productId, quantity) =>
  axios.post(
    API_URL,
    { product: productId, quantity },
    { headers: { Authorization: `Bearer ${token}` } }
  );

export const updateCart = (token, id, quantity) =>
  axios.patch(
    `${API_URL}/${id}`,
    { quantity },
    { headers: { Authorization: `Bearer ${token}` } }
  );

export const removeFromCart = (token, id) =>
  axios.delete(`${API_URL}/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const clearCart = (token) =>
  axios.delete(API_URL, {
    headers: { Authorization: `Bearer ${token}` },
  });
