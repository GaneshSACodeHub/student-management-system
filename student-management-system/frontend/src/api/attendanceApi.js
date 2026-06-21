import axiosInstance from "./axiosInstance";

/**
 * API functions for all Attendance operations.
 * Each function returns the Axios promise directly - pages are responsible
 * for awaiting it and handling loading/error/empty states themselves
 * (per the simplified, hook-free architecture).
 */

// POST /api/attendance
export const markAttendance = (attendanceData) => {
  return axiosInstance.post("/attendance", attendanceData);
};

// GET /api/attendance/student/{studentId}
export const getAttendanceByStudent = (studentId) => {
  return axiosInstance.get(`/attendance/student/${studentId}`);
};

// GET /api/attendance/student/{studentId}/percentage
export const getAttendancePercentage = (studentId) => {
  return axiosInstance.get(`/attendance/student/${studentId}/percentage`);
};

// DELETE /api/attendance/{id}
export const deleteAttendance = (id) => {
  return axiosInstance.delete(`/attendance/${id}`);
};