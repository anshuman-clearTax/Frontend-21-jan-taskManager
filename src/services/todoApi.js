const API_BASE_URL = 'https://dummyjson.com';

export const fetchAllTodos = async () => {
  const response = await fetch(`${API_BASE_URL}/todos?limit=0`);
  if (!response.ok) {
    throw new Error('Failed to fetch todos');
  }
  return response.json();
};

export const fetchTodoById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/todos/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch todo');
  }
  return response.json();
};

export const fetchUserById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/users/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch user');
  }
  return response.json();
};

export const fetchAllUsers = async () => {
  const response = await fetch(`${API_BASE_URL}/users?limit=0&select=id,username,firstName,lastName`);
  if (!response.ok) {
    throw new Error('Failed to fetch users');
  }
  return response.json();
};

export const fetchTodosByUserId = async (userId) => {
  const response = await fetch(`${API_BASE_URL}/todos/user/${userId}`);
  if (!response.ok) {
    throw new Error('Failed to fetch user todos');
  }
  return response.json();
};
