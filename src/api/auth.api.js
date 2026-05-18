import api from "./axios";

// Get Sanctum CSRF cookie before auth requests
const getCsrfCookie = async () => {
  await api.get("/sanctum/csrf-cookie");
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
