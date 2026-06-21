import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getStudentById, updateStudent } from "../api/studentApi";
import StudentForm from "../components/student/StudentForm";
import Loader from "../components/common/Loader";
import ErrorMessage from "../components/common/ErrorMessage";

/**
 * Fetches an existing student by id, pre-fills StudentForm, and calls
 * updateStudent on submit.
 *
 * API calls and loading/error state live directly in this page component
 * (useState + useEffect) - no custom hook, per the simplified architecture.
 */
function EditStudentPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const fetchStudent = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getStudentById(id);
      setStudent(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load student. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudent();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleUpdate = async (payload) => {
    setSubmitting(true);
    setSubmitError(null);
    try {
      await updateStudent(id, payload);
      navigate("/");
    } catch (err) {
      setSubmitError(
        err.response?.data?.message ||
          "Failed to update student. Please check your input and try again."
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
          Edit Student
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Update the student's details and subject marks. Average and grade
          will be recalculated automatically.
        </p>
      </div>

      {loading && <Loader message="Loading student..." />}

      {!loading && error && (
        <ErrorMessage message={error} onRetry={fetchStudent} />
      )}

      {!loading && !error && student && (
        <>
          {submitError && (
            <div className="mb-6">
              <ErrorMessage message={submitError} />
            </div>
          )}

          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <StudentForm
              initialData={student}
              onSubmit={handleUpdate}
              submitLabel="Update Student"
              submitting={submitting}
            />
          </div>
        </>
      )}
    </div>
  );
}

export default EditStudentPage;