import api from "./api";

export const getStudents = async () => {
  const response = await api.get("/users?limit=0");
  return response.data.users;
};

export const getStudentById = async (id) => {
  const response = await api.get(`/users/${id}`);
  return response.data;
};

export const addStudent = async (data) => {
  const response = await api.post("/users/add", data);
  return response.data;
};

export const updateStudent = async (id, data) => {
  const response = await api.put(`/users/${id}`, data);
  return response.data;
};

export const deleteStudent = async (id) => {
  const response = await api.delete(`/users/${id}`);
  return response.data;
};

export const searchStudents = async (query) => {
  const response = await api.get(
    `/users/search?q=${encodeURIComponent(query)}`
  );
  return response.data.users;
};