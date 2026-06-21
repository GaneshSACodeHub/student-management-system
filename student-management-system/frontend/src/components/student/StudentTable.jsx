import { useState } from "react";
import { Link } from "react-router-dom";
import ConfirmDialog from "../common/ConfirmDialog";

/**
 * Renders the list of students in a table.
 *
 * Owns its own delete-confirmation state (which row is pending deletion)
 * internally via ConfirmDialog, but delegates the actual delete API call
 * back to the parent page via the onDelete prop - this component never
 * calls the API directly.
 */
const gradeStyles = {
  A: "bg-emerald-50 text-emerald-700 border-emerald-200",
  B: "bg-indigo-50 text-indigo-700 border-indigo-200",
  C: "bg-amber-50 text-amber-700 border-amber-200",
  D: "bg-rose-50 text-rose-700 border-rose-200",
};

function GradeBadge({ grade }) {
  const styles = gradeStyles[grade] || "bg-slate-50 text-slate-600 border-slate-200";
  return (
    <span
      className={`inline-flex h-6 w-6 items-center justify-center rounded-full border text-xs font-semibold ${styles}`}
    >
      {grade}
    </span>
  );
}

function StudentTable({ students, onDelete }) {
  const [studentToDelete, setStudentToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const handleConfirmDelete = async () => {
    setDeleting(true);
    await onDelete(studentToDelete.id);
    setDeleting(false);
    setStudentToDelete(null);
  };

  return (
    <>
      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left font-semibold text-slate-600">
                Roll No.
              </th>
              <th className="px-4 py-3 text-left font-semibold text-slate-600">
                Name
              </th>
              <th className="px-4 py-3 text-left font-semibold text-slate-600">
                Department
              </th>
              <th className="px-4 py-3 text-left font-semibold text-slate-600">
                Email
              </th>
              <th className="px-4 py-3 text-center font-semibold text-slate-600">
                Average
              </th>
              <th className="px-4 py-3 text-center font-semibold text-slate-600">
                Grade
              </th>
              <th className="px-4 py-3 text-right font-semibold text-slate-600">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {students.map((student) => (
              <tr key={student.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium text-slate-900">
                  {student.rollNumber}
                </td>
                <td className="px-4 py-3 text-slate-700">{student.fullName}</td>
                <td className="px-4 py-3 text-slate-500">{student.department}</td>
                <td className="px-4 py-3 text-slate-500">{student.email}</td>
                <td className="px-4 py-3 text-center text-slate-700">
                  {student.averageMarks?.toFixed(1)}
                </td>
                <td className="px-4 py-3 text-center">
                  <GradeBadge grade={student.grade} />
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <Link
                      to={`/students/edit/${student.id}`}
                      className="rounded-md px-3 py-1.5 text-xs font-semibold text-indigo-600 transition-colors hover:bg-indigo-50"
                    >
                      Edit
                    </Link>
                    <button
                      type="button"
                      onClick={() => setStudentToDelete(student)}
                      className="rounded-md px-3 py-1.5 text-xs font-semibold text-rose-600 transition-colors hover:bg-rose-50"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ConfirmDialog
        open={!!studentToDelete}
        title="Delete student?"
        message={
          studentToDelete
            ? `This will permanently remove ${studentToDelete.fullName} (${studentToDelete.rollNumber}) and cannot be undone.`
            : ""
        }
        confirmLabel={deleting ? "Deleting..." : "Delete"}
        onConfirm={handleConfirmDelete}
        onCancel={() => setStudentToDelete(null)}
      />
    </>
  );
}

export default StudentTable;