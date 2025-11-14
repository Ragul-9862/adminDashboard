import axios from "axios";
export const storage = "/uploads"


const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:4000/api", 
  withCredentials: true,
});




// Automatically attach token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("authToken");
  
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  
  return config;
});

// Optional: Handle Unauthorized globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.log("Unauthorized — redirecting to login...");
      // you can clear storage or redirect
    }
    return Promise.reject(error);
  }
);

export default api;
