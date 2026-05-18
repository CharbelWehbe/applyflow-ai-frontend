import axios from "axios";

const api = axios.create({
  // baseURL: "https://deskbound-overnight-barracuda.ngrok-free.dev/api",
  baseURL: import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api", //Mobiel Testing
  // baseURL:  "http://127.0.0.1:8000/api",            // Local host development
    //  baseURL : import.meta.env.VITE_API_URL,



  headers: {
    "Content-Type": "application/json",

    // Prevent ngrok warning page
    "ngrok-skip-browser-warning": "true",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (res) => res,

  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");

      window.location.href = "/login";
    }

    return Promise.reject(error);
  },
);

export default api;
