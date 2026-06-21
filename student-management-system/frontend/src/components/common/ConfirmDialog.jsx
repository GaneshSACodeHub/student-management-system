/**
 * Reusable confirmation modal, used before destructive actions
 * (e.g., deleting a student or attendance record).
 *
 * Usage:
 *   const [confirmOpen, setConfirmOpen] = useState(false);
 *   const [targetId, setTargetId] = useState(null);
 *
 *   <ConfirmDialog
 *     open={confirmOpen}
 *     title="Delete student?"
 *     message="This will permanently remove this student and cannot be undone."
 *     confirmLabel="Delete"
 *     onConfirm={() => handleDelete(targetId)}
 *     onCancel={() => setConfirmOpen(false)}
 *   />
 *
 * Renders nothing when open=false, so it's safe to mount unconditionally
 * at the bottom of any page.
 */
function ConfirmDialog({
  open,
  title = "Are you sure?",
  message = "This action cannot be undone.",
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  onConfirm,
  onCancel,
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
    >
      <div className="w-full max-w-sm rounded-lg bg-white p-6 shadow-xl">
        <h3
          id="confirm-dialog-title"
          className="text-base font-semibold text-slate-900"
        >
          {title}
        </h3>
        <p className="mt-2 text-sm text-slate-500">{message}</p>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-md px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-md bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-rose-700"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDialog;