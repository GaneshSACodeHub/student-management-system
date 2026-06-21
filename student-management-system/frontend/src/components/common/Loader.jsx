/**
 * Reusable loading indicator shown while a page or section is fetching data.
 *
 * Usage:
 *   {loading && <Loader />}
 *
 * Accepts an optional message to contextualize what's loading
 * (e.g., "Loading students...", "Saving changes...").
 */
function Loader({ message = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16">
      <div
        className="h-9 w-9 animate-spin rounded-full border-[3px] border-slate-200 border-t-indigo-600"
        role="status"
        aria-label="Loading"
      />
      <p className="text-sm font-medium text-slate-500">{message}</p>
    </div>
  );
}

export default Loader;