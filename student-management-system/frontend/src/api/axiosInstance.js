import axios from "axios";

/**
 * Centralized Axios instance for all API calls.
 *
 * baseURL points to the Spring Boot backend (http://localhost:8080).
 * All API modules (studentApi.js, attendanceApi.js) import this instance
 * instead of creating their own - keeps the base URL and config in one place.
 */
const axiosInstance = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosInstance;