import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { createStudent } from "../api/studentApi";
import StudentForm from "../components/student/StudentForm";
import ErrorMessage from "../components/common/ErrorMessage";

/**
 * Renders StudentForm for creating a new student.
 * Calls createStudent on submit, navigates back to the list on success.
 *
 * API call and loading/error state live directly in this page component,
 * no custom hook, per the simplified architecture.
 */
function AddStudentPage() {
  const navigate = useNavigate();

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleCreate = async (payload) => {
    setSubmitting(true);
    setError(null);
    try {
      await createStudent(payload);
      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to create student. Please check your input and try again."
      );
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-6 py-8">
      <div className="mb-6">
        <Link
          to="/"
          className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
        >
          &larr; Back to students
        </Link>
        <h1 className="mt-2 text-xl font-semibold tracking-tight text-slate-900">
          Add Student
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Enter the student's details and subject marks. Average and grade
          will be calculated automatically.
        </p>
      </div>

      {error && (
        <div className="mb-6">
          <ErrorMessage message={error} />
        </div>
      )}

      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <StudentForm
          onSubmit={handleCreate}
          submitLabel="Add Student"
          submitting={submitting}
        />
      </div>
    </div>
  );
}

export default AddStudentPage;