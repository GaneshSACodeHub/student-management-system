import { useState } from "react";

/**
 * Shared form for adding or editing a student.
 *
 * This component does NOT call the API directly - it collects input via
 * controlled fields, runs basic client-side validation, and calls the
 * onSubmit prop with a clean payload matching StudentRequestDTO's shape.
 * The parent page (AddStudentPage / EditStudentPage) owns the actual
 * createStudent/updateStudent API call and loading/error state.
 *
 * averageMarks and grade are NEVER part of this form - they are calculated
 * automatically by the backend and only ever shown, never edited.
 */
const emptyForm = {
  fullName: "",
  rollNumber: "",
  email: "",
  phoneNumber: "",
  dateOfBirth: "",
  department: "",
  marks1: "",
  marks2: "",
  marks3: "",
  marks4: "",
  marks5: "",
};

function StudentForm({
  initialData = emptyForm,
  onSubmit,
  submitLabel = "Save Student",
  submitting = false,
}) {
  const [formData, setFormData] = useState({ ...emptyForm, ...initialData });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!formData.rollNumber.trim()) newErrors.rollNumber = "Roll number is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.department.trim()) newErrors.department = "Department is required";

    ["marks1", "marks2", "marks3", "marks4", "marks5"].forEach((field) => {
      const value = formData[field];
      if (value === "" || value === null) {
        newErrors[field] = "Required";
      } else if (Number(value) < 0 || Number(value) > 100) {
        newErrors[field] = "Must be 0-100";
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    const payload = {
      fullName: formData.fullName.trim(),
      rollNumber: formData.rollNumber.trim(),
      email: formData.email.trim(),
      phoneNumber: formData.phoneNumber.trim() || null,
      dateOfBirth: formData.dateOfBirth || null,
      department: formData.department.trim(),
      marks1: Number(formData.marks1),
      marks2: Number(formData.marks2),
      marks3: Number(formData.marks3),
      marks4: Number(formData.marks4),
      marks5: Number(formData.marks5),
    };

    onSubmit(payload);
  };

  const inputClasses = (field) =>
    `w-full rounded-md border px-3 py-2 text-sm text-slate-900 outline-none transition-colors focus:ring-2 focus:ring-indigo-200 ${
      errors[field]
        ? "border-rose-400 focus:border-rose-500"
        : "border-slate-300 focus:border-indigo-500"
    }`;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Personal Details */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Full Name
          </label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            className={inputClasses("fullName")}
            placeholder="e.g. Aditi Sharma"
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-rose-600">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Roll Number
          </label>
          <input
            type="text"
            name="rollNumber"
            value={formData.rollNumber}
            onChange={handleChange}
            className={inputClasses("rollNumber")}
            placeholder="e.g. CS101"
          />
          {errors.rollNumber && (
            <p className="mt-1 text-xs text-rose-600">{errors.rollNumber}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={inputClasses("email")}
            placeholder="e.g. aditi@example.com"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-rose-600">{errors.email}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Phone Number
          </label>
          <input
            type="text"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            className={inputClasses("phoneNumber")}
            placeholder="Optional"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Date of Birth
          </label>
          <input
            type="date"
            name="dateOfBirth"
            value={formData.dateOfBirth}
            onChange={handleChange}
            className={inputClasses("dateOfBirth")}
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Department
          </label>
          <input
            type="text"
            name="department"
            value={formData.department}
            onChange={handleChange}
            className={inputClasses("department")}
            placeholder="e.g. Computer Science"
          />
          {errors.department && (
            <p className="mt-1 text-xs text-rose-600">{errors.department}</p>
          )}
        </div>
      </div>

      {/* Marks */}
      <div>
        <h3 className="mb-3 text-sm font-semibold text-slate-700">
          Subject Marks (0-100)
        </h3>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
          {["marks1", "marks2", "marks3", "marks4", "marks5"].map((field, idx) => (
            <div key={field}>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Subject {idx + 1}
              </label>
              <input
                type="number"
                name={field}
                min="0"
                max="100"
                value={formData[field]}
                onChange={handleChange}
                className={inputClasses(field)}
              />
              {errors[field] && (
                <p className="mt-1 text-xs text-rose-600">{errors[field]}</p>
              )}
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-slate-400">
          Average and grade are calculated automatically after saving.
        </p>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-md bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {submitting ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}

export default StudentForm;