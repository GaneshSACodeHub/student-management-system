import axiosInstance from "./axiosInstance";

/**
 * API functions for all Student operations.
 * Each function returns the Axios promise directly - pages are responsible
 * for awaiting it and handling loading/error/empty states themselves
 * (per the simplified, hook-free architecture).
 */

// GET /api/students
export const getAllStudents = () => {
  return axiosInstance.get("/students");
};

// GET /api/students/{id}
export const getStudentById = (id) => {
  return axiosInstance.get(`/students/${id}`);
};

// POST /api/students
export const createStudent = (studentData) => {
  return axiosInstance.post("/students", studentData);
};

// PUT /api/students/{id}
export const updateStudent = (id, studentData) => {
  return axiosInstance.put(`/students/${id}`, studentData);
};

// DELETE /api/students/{id}
export const deleteStudent = (id) => {
  return axiosInstance.delete(`/students/${id}`);
};

// GET /api/students/search?keyword=
export const searchStudents = (keyword) => {
  return axiosInstance.get("/students/search", {
    params: { keyword },
  });
};