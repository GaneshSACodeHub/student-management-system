import { Link } from "react-router-dom";

/**
 * Fallback page rendered for any unmatched route.
 * Wired up as the catch-all ("*") route in AppRoutes.jsx.
 */
function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-center px-6 py-24 text-center">
      <p className="text-sm font-semibold text-indigo-600">404</p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
        Page not found
      </h1>
      <p className="mt-2 max-w-sm text-sm text-slate-500">
        The page you're looking for doesn't exist or may have been moved.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
      >
        Back to Students
      </Link>
    </div>
  );
}

export default NotFoundPage;