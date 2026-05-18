import api from "./axios";
import axios from "axios";

// Sanctum CSRF cookie request
const getCsrfCookie = async () => {
  await axios.get(
    "https://applyflow-ai-backend.onrender.com/sanctum/csrf-cookie",
    {
      withCredentials: true,
    }
  );
};

export const register = async (data) => {
  await getCsrfCookie();
  return api.post("/register", data);
};

export const login = async (data) => {
  await getCsrfCookie();
  return api.post("/login", data);
};

export const logout = () => api.post("/logout");

export const getMe = () => api.get("/me");

export const forgotPassword = async (data) => {
  await getCsrfCookie();
  return api.post("/forgot-password", data);
};

export const resetPassword = async (data) => {
  await getCsrfCookie();
  return api.post("/reset-password", data);
};