import axios from "axios";
import { API_URL } from "./config";

// Shared Axios client with backend baseURL and cookie credentials enabled
const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

export default api;
