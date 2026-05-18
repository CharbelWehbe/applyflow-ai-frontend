import api from "./axios";

export const register = (data) => api.post("/register", data);

export const login = (data) => api.post("/login", data);

export const logout = () => api.post("/logout");

export const getMe = () => api.get("/me");

export const forgotPassword = (data) =>
  api.post("/forgot-password", data);

export const resetPassword = (data) =>
  api.post("/reset-password", data);