import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3001/api",
  timeout: 10000,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.error || "Erro ao conectar com o servidor.";
    return Promise.reject(new Error(message));
  }
);

export const tipoFuncionarioService = {
  listar: (page = 1, limit = 10) => api.get(`/tipo-funcionarios?page=${page}&limit=${limit}`),
  buscarPorId: (id) => api.get(`/tipo-funcionarios/${id}`),
  criar: (data) => api.post("/tipo-funcionarios", data),
  atualizar: (id, data) => api.put(`/tipo-funcionarios/${id}`, data),
  remover: (id) => api.delete(`/tipo-funcionarios/${id}`),
};

export const funcionarioService = {
  listar: (page = 1, limit = 10) => api.get(`/funcionarios?page=${page}&limit=${limit}`),
  buscarPorId: (id) => api.get(`/funcionarios/${id}`),
  criar: (data) => api.post("/funcionarios", data),
  atualizar: (id, data) => api.put(`/funcionarios/${id}`, data),
  remover: (id) => api.delete(`/funcionarios/${id}`),
};

export const tipoItemService = {
  listar: (page = 1, limit = 10) => api.get(`/tipo-itens?page=${page}&limit=${limit}`),
  buscarPorId: (id) => api.get(`/tipo-itens/${id}`),
  criar: (data) => api.post("/tipo-itens", data),
  atualizar: (id, data) => api.put(`/tipo-itens/${id}`, data),
  remover: (id) => api.delete(`/tipo-itens/${id}`),
};

export const produtoService = {
  listar: (page = 1, limit = 10) => api.get(`/produtos?page=${page}&limit=${limit}`),
  buscarPorId: (id) => api.get(`/produtos/${id}`),
  criar: (data) => api.post("/produtos", data),
  atualizar: (id, data) => api.put(`/produtos/${id}`, data),
  remover: (id) => api.delete(`/produtos/${id}`),
  resumo: () => api.get("/produtos/resumo"),
};

export default api;
