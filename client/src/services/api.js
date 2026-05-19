import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

export const getTodos = () => apiClient.get('/todos');

export const getTodoById = (id) => apiClient.get(`/todos/${id}`);

export const createTodo = (data) => apiClient.post('/todos', data);

export const updateTodo = (id, data) => apiClient.put(`/todos/${id}`, data);

export const deleteTodo = (id) => apiClient.delete(`/todos/${id}`);

export default apiClient;
