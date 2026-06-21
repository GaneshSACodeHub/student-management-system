import { Routes, Route } from "react-router-dom";
import StudentListPage from "../pages/StudentListPage";
import AddStudentPage from "../pages/AddStudentPage";
import EditStudentPage from "../pages/EditStudentPage";
import AttendancePage from "../pages/AttendancePage";
import NotFoundPage from "../pages/NotFoundPage";

/**
 * Central route definitions for the app.
 * Rendered once inside App.jsx, below the Navbar (which is present on
 * every route since it's rendered outside of <Routes>).
 */
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<StudentListPage />} />
      <Route path="/students/add" element={<AddStudentPage />} />
      <Route path="/students/edit/:id" element={<EditStudentPage />} />
      <Route path="/attendance" element={<AttendancePage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default AppRoutes;