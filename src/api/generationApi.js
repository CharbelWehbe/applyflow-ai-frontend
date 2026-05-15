import api from "./axios";

export const generateContent = (data) => api.post("/generate-content", data);
export const getHistory = () => api.get("/content");
