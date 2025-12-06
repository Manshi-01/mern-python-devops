import axios from "axios";

const api = axios.create({
  baseURL: "/api", // nginx proxy — no hardcoded ports
});

export default api;
