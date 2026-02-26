import axios from "axios";
const api = axios.create({ baseURL: `http://localhost:8089` });
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
export default api;

//created instance of axios to use it in other places and attaches token before making a request
