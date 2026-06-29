// Using axios for HTTP requests — cleaner than fetch for error handling
import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com/users";

// Grab all users from the API
export const getUsers = () => axios.get(API_URL);

// JSONPlaceholder simulates a successful POST but doesn't actually save anything

export const createUser = (user) => axios.post(API_URL, user);

// Same deal with PUT — simulated success, we update local state ourselves
export const updateUser = (id, user) => axios.put(`${API_URL}/${id}`, user);

// DELETE also just simulates — we filter the user out of state on success
export const deleteUser = (id) => axios.delete(`${API_URL}/${id}`);
