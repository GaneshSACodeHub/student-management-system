import { useState } from "react";
import ConfirmDialog from "../common/ConfirmDialog";

/**
 * Renders a student's attendance history in a table.
 *
 * Owns its own delete-confirmation state internally via ConfirmDialog, but
 * delegates the actual delete API call back to the parent page via the
 * onDelete prop - mirrors the exact pattern used in StudentTable.jsx.
 */
const statusStyles = {
  PRESENT: "bg-emerald-50 text-emerald-700 border-emerald-200",
  ABSENT: "bg-rose-50 text-rose-700 border-rose-200",
  LATE: "bg-amber-50 text-amber-700 border-amber-200",
};

const statusLabels = {
  PRESENT: "Present",
  ABSENT: "Absent",
  LATE: "Late",
};

function StatusBadge({ status }) {
  const styles = statusStyles[status] || "bg-slate-50 text-slate-600 border-slate-200";
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${styles}`}
    >
      {statusLabels[status] || status}
    </span>
  );
}

function AttendanceTable({ records, onDelete }) {
  const [recordToDelete, setRecordToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const handleConfirmDelete = async () => {
    setDeleting(true);
    await onDelete(recordToDelete.id);
    setDeleting(false);
    setRecordToDelete(null);
  };

  return (
    <>
      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left font-semibold text-slate-600">
                Date
              </th>
              <th className="px-4 py-3 text-left font-semibold text-slate-600">
                Student
              </th>
              <th className="px-4 py-3 text-center font-semibold text-slate-600">
                Status
              </th>
              <th className="px-4 py-3 text-right font-semibold text-slate-600">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {records.map((record) => (
              <tr key={record.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium text-slate-900">
                  {record.date}
                </td>
                <td className="px-4 py-3 text-slate-700">{record.studentName}</td>
                <td className="px-4 py-3 text-center">
                  <StatusBadge status={record.status} />
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => setRecordToDelete(record)}
                    className="rounded-md px-3 py-1.5 text-xs font-semibold text-rose-600 transition-colors hover:bg-rose-50"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ConfirmDialog
        open={!!recordToDelete}
        title="Delete attendance record?"
        message={
          recordToDelete
            ? `This will permanently remove the ${statusLabels[recordToDelete.status]?.toLowerCase()} record for ${recordToDelete.studentName} on ${recordToDelete.date}.`
            : ""
        }
        confirmLabel={deleting ? "Deleting..." : "Delete"}
        onConfirm={handleConfirmDelete}
        onCancel={() => setRecordToDelete(null)}
      />
    </>
  );
}

export default AttendanceTable;