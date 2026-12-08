import axios from "axios";

const api = axios.create({
  baseURL: "https://projeto-node-7tso.onrender.com",
});

export default api;
