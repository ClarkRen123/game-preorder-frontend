import axios from "axios";
export const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080" });
// optional: attach token from localStorage
api.interceptors.request.use((cfg) => {
    const tok = localStorage.getItem("token");
    if (tok) cfg.headers.Authorization = `Bearer ${tok}`;
    return cfg;
});