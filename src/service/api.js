import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 60000,
});





export const registerUser = (data) => {
  return api.post("/register", data);
};

export const loginUser = (data) => {
  return api.post("/login", data);
};

export default api;