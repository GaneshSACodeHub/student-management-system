import { useState } from "react";

/**
 * Form for marking attendance for a student.
 *
 * Does not call the API itself - collects input via controlled fields and
 * calls the onSubmit prop with a payload matching AttendanceRequestDTO's
 * shape. The parent page (AttendancePage) owns the actual markAttendance
 * API call and loading/error state.
 *
 * Requires a "students" prop (list of { id, fullName, rollNumber }) to
 * populate the student dropdown - the parent page is responsible for
 * fetching this list via getAllStudents().
 */
function AttendanceForm({ students, defaultStudentId = "", onSubmit, submitting = false }) {
  const today = new Date().toISOString().split("T")[0];

  const [formData, setFormData] = useState({
    studentId: defaultStudentId,
    date: today,
    status: "PRESENT",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.studentId) newErrors.studentId = "Please select a student";
    if (!formData.date) newErrors.date = "Date is required";
    if (formData.date > today) newErrors.date = "Date cannot be in the future";
    if (!formData.status) newErrors.status = "Status is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    onSubmit({
      studentId: Number(formData.studentId),
      date: formData.date,
      status: formData.status,
    });
  };

  const inputClasses = (field) =>
    `w-full rounded-md border px-3 py-2 text-sm text-slate-900 outline-none transition-colors focus:ring-2 focus:ring-indigo-200 ${
      errors[field]
        ? "border-rose-400 focus:border-rose-500"
        : "border-slate-300 focus:border-indigo-500"
    }`;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Student
          </label>
          <select
            name="studentId"
            value={formData.studentId}
            onChange={handleChange}
            className={inputClasses("studentId")}
          >
            <option value="">Select student</option>
            {students.map((student) => (
              <option key={student.id} value={student.id}>
                {student.fullName} ({student.rollNumber})
              </option>
            ))}
          </select>
          {errors.studentId && (
            <p className="mt-1 text-xs text-rose-600">{errors.studentId}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Date
          </label>
          <input
            type="date"
            name="date"
            max={today}
            value={formData.date}
            onChange={handleChange}
            className={inputClasses("date")}
          />
          {errors.date && (
            <p className="mt-1 text-xs text-rose-600">{errors.date}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Status
          </label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className={inputClasses("status")}
          >
            <option value="PRESENT">Present</option>
            <option value="ABSENT">Absent</option>
            <option value="LATE">Late</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-md bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {submitting ? "Saving..." : "Mark Attendance"}
      </button>
    </form>
  );
}

export default AttendanceForm;