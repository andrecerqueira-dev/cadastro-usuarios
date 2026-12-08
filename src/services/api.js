import axios from "axios";

const api = axios.create({
  baseURL: "https://projeto-node-7tsa.onrender.com",
});

export default api;

