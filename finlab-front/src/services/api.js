import axios from "axios";

const api = axios.create({
  // TROQUE ESTA URL PELA QUE APARECEU NO SEU TERMINAL (dotnet run)
  baseURL: "http://localhost:5223/api",
});

// Este bloco injeta o Token de segurança automaticamente em todas as requisições
api.interceptors.request.use(async (config) => {
  const token = sessionStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
