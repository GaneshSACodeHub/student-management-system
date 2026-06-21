import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getAllStudents, deleteStudent, searchStudents } from "../api/studentApi";
import Loader from "../components/common/Loader";
import ErrorMessage from "../components/common/ErrorMessage";
import EmptyState from "../components/common/EmptyState";
import StudentTable from "../components/student/StudentTable";
import StudentSearchBar from "../components/student/StudentSearchBar";

/**
 * Lists all students, with search, edit/delete actions, and a link to
 * add a new student.
 *
 * API calls and loading/error state live directly in this page component
 * (useState + useEffect) - no custom hook, per the simplified architecture.
 */
function StudentListPage() {
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeKeyword, setActiveKeyword] = useState("");

  const fetchStudents = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getAllStudents();
      setStudents(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load students. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSearch = async (keyword) => {
    setActiveKeyword(keyword);
    setLoading(true);
    setError(null);
    try {
      const response = keyword
        ? await searchStudents(keyword)
        : await getAllStudents();
      setStudents(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Search failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteStudent(id);
      setStudents((prev) => prev.filter((s) => s.id !== id));
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to delete student. Please try again."
      );
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-slate-900">
            Students
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage student records, marks, and grades.
          </p>
        </div>
        <Link
          to="/students/add"
          className="inline-flex items-center justify-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
        >
          + Add Student
        </Link>
      </div>

      <div className="mt-6">
        <StudentSearchBar onSearch={handleSearch} />
      </div>

      <div className="mt-6">
        {loading && <Loader message="Loading students..." />}

        {!loading && error && (
          <ErrorMessage message={error} onRetry={fetchStudents} />
        )}

        {!loading && !error && students.length === 0 && activeKeyword && (
          <EmptyState
            title="No matches found"
            message={`No students match "${activeKeyword}". Try a different name or roll number.`}
          />
        )}

        {!loading && !error && students.length === 0 && !activeKeyword && (
          <EmptyState
            title="No students yet"
            message="Add your first student to get started."
            actionLabel="Add Student"
            onAction={() => navigate("/students/add")}
          />
        )}

        {!loading && !error && students.length > 0 && (
          <StudentTable students={students} onDelete={handleDelete} />
        )}
      </div>
    </div>
  );
}

export default StudentListPage;