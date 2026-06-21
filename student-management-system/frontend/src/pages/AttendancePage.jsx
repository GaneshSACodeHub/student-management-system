import { useState, useEffect } from "react";
import { getAllStudents } from "../api/studentApi";
import {
  markAttendance,
  getAttendanceByStudent,
  getAttendancePercentage,
  deleteAttendance,
} from "../api/attendanceApi";
import Loader from "../components/common/Loader";
import ErrorMessage from "../components/common/ErrorMessage";
import EmptyState from "../components/common/EmptyState";
import AttendanceForm from "../components/attendance/AttendanceForm";
import AttendanceTable from "../components/attendance/AttendanceTable";

/**
 * Combines the student list (for the dropdown), the attendance marking
 * form, a selected student's attendance history, and their attendance
 * percentage.
 *
 * All API calls and state live directly in this page component (useState +
 * useEffect) - no custom hook, per the simplified architecture.
 */
function AttendancePage() {
  // Student list (for the form dropdown + selector)
  const [students, setStudents] = useState([]);
  const [studentsLoading, setStudentsLoading] = useState(true);
  const [studentsError, setStudentsError] = useState(null);

  // Currently selected student for viewing history/percentage
  const [selectedStudentId, setSelectedStudentId] = useState("");

  // Attendance history for the selected student
  const [records, setRecords] = useState([]);
  const [recordsLoading, setRecordsLoading] = useState(false);
  const [recordsError, setRecordsError] = useState(null);

  // Attendance percentage for the selected student
  const [percentage, setPercentage] = useState(null);

  // Mark-attendance form submission state
  const [marking, setMarking] = useState(false);
  const [markError, setMarkError] = useState(null);

  const fetchStudents = async () => {
    setStudentsLoading(true);
    setStudentsError(null);
    try {
      const response = await getAllStudents();
      setStudents(response.data);
    } catch (err) {
      setStudentsError(
        err.response?.data?.message || "Failed to load students. Please try again."
      );
    } finally {
      setStudentsLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchAttendanceForStudent = async (studentId) => {
    setRecordsLoading(true);
    setRecordsError(null);
    try {
      const [historyResponse, percentageResponse] = await Promise.all([
        getAttendanceByStudent(studentId),
        getAttendancePercentage(studentId),
      ]);
      setRecords(historyResponse.data);
      setPercentage(percentageResponse.data);
    } catch (err) {
      setRecordsError(
        err.response?.data?.message ||
          "Failed to load attendance history. Please try again."
      );
    } finally {
      setRecordsLoading(false);
    }
  };

  useEffect(() => {
    if (selectedStudentId) {
      fetchAttendanceForStudent(selectedStudentId);
    } else {
      setRecords([]);
      setPercentage(null);
    }
  }, [selectedStudentId]);

  const handleMarkAttendance = async (payload) => {
    setMarking(true);
    setMarkError(null);
    try {
      await markAttendance(payload);
      // If the marked student is the one currently being viewed, refresh
      if (String(payload.studentId) === String(selectedStudentId)) {
        await fetchAttendanceForStudent(selectedStudentId);
      }
    } catch (err) {
      setMarkError(
        err.response?.data?.message ||
          "Failed to mark attendance. Please try again."
      );
    } finally {
      setMarking(false);
    }
  };

  const handleDeleteAttendance = async (id) => {
    try {
      await deleteAttendance(id);
      setRecords((prev) => prev.filter((r) => r.id !== id));
      if (selectedStudentId) {
        const percentageResponse = await getAttendancePercentage(selectedStudentId);
        setPercentage(percentageResponse.data);
      }
    } catch (err) {
      setRecordsError(
        err.response?.data?.message ||
          "Failed to delete attendance record. Please try again."
      );
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-slate-900">
          Attendance
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Mark daily attendance and review a student's attendance history.
        </p>
      </div>

      {/* Mark Attendance Form */}
      <div className="mt-6 rounded-lg border border-slate-200 bg-white p-6">
        <h2 className="mb-4 text-sm font-semibold text-slate-700">
          Mark Attendance
        </h2>

        {studentsLoading && <Loader message="Loading students..." />}

        {!studentsLoading && studentsError && (
          <ErrorMessage message={studentsError} onRetry={fetchStudents} />
        )}

        {!studentsLoading && !studentsError && students.length === 0 && (
          <EmptyState
            title="No students yet"
            message="Add a student first before marking attendance."
          />
        )}

        {!studentsLoading && !studentsError && students.length > 0 && (
          <>
            {markError && (
              <div className="mb-4">
                <ErrorMessage message={markError} />
              </div>
            )}
            <AttendanceForm
              students={students}
              defaultStudentId={selectedStudentId}
              onSubmit={handleMarkAttendance}
              submitting={marking}
            />
          </>
        )}
      </div>

      {/* View History */}
      {!studentsLoading && !studentsError && students.length > 0 && (
        <div className="mt-6 rounded-lg border border-slate-200 bg-white p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="w-full sm:max-w-xs">
              <label className="mb-1 block text-sm font-medium text-slate-700">
                View history for
              </label>
              <select
                value={selectedStudentId}
                onChange={(e) => setSelectedStudentId(e.target.value)}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
              >
                <option value="">Select a student</option>
                {students.map((student) => (
                  <option key={student.id} value={student.id}>
                    {student.fullName} ({student.rollNumber})
                  </option>
                ))}
              </select>
            </div>

            {selectedStudentId && percentage !== null && (
              <div className="text-sm text-slate-600">
                Attendance rate:{" "}
                <span className="text-base font-semibold text-slate-900">
                  {percentage.toFixed(1)}%
                </span>
              </div>
            )}
          </div>

          <div className="mt-5">
            {!selectedStudentId && (
              <EmptyState
                title="No student selected"
                message="Choose a student above to view their attendance history."
              />
            )}

            {selectedStudentId && recordsLoading && (
              <Loader message="Loading attendance history..." />
            )}

            {selectedStudentId && !recordsLoading && recordsError && (
              <ErrorMessage
                message={recordsError}
                onRetry={() => fetchAttendanceForStudent(selectedStudentId)}
              />
            )}

            {selectedStudentId &&
              !recordsLoading &&
              !recordsError &&
              records.length === 0 && (
                <EmptyState
                  title="No attendance records"
                  message="Attendance hasn't been marked for this student yet."
                />
              )}

            {selectedStudentId &&
              !recordsLoading &&
              !recordsError &&
              records.length > 0 && (
                <AttendanceTable
                  records={records}
                  onDelete={handleDeleteAttendance}
                />
              )}
          </div>
        </div>
      )}
    </div>
  );
}

export default AttendancePage;