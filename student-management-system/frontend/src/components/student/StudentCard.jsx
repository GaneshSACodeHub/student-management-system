import { Link } from "react-router-dom";

/**
 * Alternate card-based display for a single student - useful for a
 * grid/card view (e.g., on smaller screens, or a future view-toggle on
 * StudentListPage) instead of the dense StudentTable rows.
 *
 * Presentational only - delete confirmation and the actual delete API call
 * are still owned by the parent (mirrors the onDelete pattern used in
 * StudentTable), this component just triggers onDeleteRequest when clicked.
 */
const gradeStyles = {
  A: "bg-emerald-50 text-emerald-700 border-emerald-200",
  B: "bg-indigo-50 text-indigo-700 border-indigo-200",
  C: "bg-amber-50 text-amber-700 border-amber-200",
  D: "bg-rose-50 text-rose-700 border-rose-200",
};

function StudentCard({ student, onDeleteRequest }) {
  const gradeStyle =
    gradeStyles[student.grade] || "bg-slate-50 text-slate-600 border-slate-200";

  return (
    <div className="flex flex-col rounded-lg border border-slate-200 bg-white p-5 transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-slate-900">
            {student.fullName}
          </h3>
          <p className="mt-0.5 text-xs text-slate-500">{student.rollNumber}</p>
        </div>
        <span
          className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold ${gradeStyle}`}
        >
          {student.grade}
        </span>
      </div>

      <dl className="mt-4 space-y-1.5 text-xs text-slate-500">
        <div className="flex justify-between">
          <dt>Department</dt>
          <dd className="font-medium text-slate-700">{student.department}</dd>
        </div>
        <div className="flex justify-between">
          <dt>Email</dt>
          <dd className="truncate font-medium text-slate-700">{student.email}</dd>
        </div>
        <div className="flex justify-between">
          <dt>Average Marks</dt>
          <dd className="font-medium text-slate-700">
            {student.averageMarks?.toFixed(1)}
          </dd>
        </div>
      </dl>

      <div className="mt-4 flex gap-2 border-t border-slate-100 pt-4">
        <Link
          to={`/students/edit/${student.id}`}
          className="flex-1 rounded-md px-3 py-1.5 text-center text-xs font-semibold text-indigo-600 transition-colors hover:bg-indigo-50"
        >
          Edit
        </Link>
        <button
          type="button"
          onClick={() => onDeleteRequest(student)}
          className="flex-1 rounded-md px-3 py-1.5 text-xs font-semibold text-rose-600 transition-colors hover:bg-rose-50"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default StudentCard;