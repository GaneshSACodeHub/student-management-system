import { NavLink } from "react-router-dom";

/**
 * Top navigation bar, rendered once in App.jsx so it's present on every page.
 * Uses NavLink (not Link) so the active route can be visually highlighted.
 */
function Navbar() {
  const linkBaseClasses =
    "rounded-md px-3 py-2 text-sm font-medium transition-colors";

  const getLinkClasses = ({ isActive }) =>
    isActive
      ? `${linkBaseClasses} bg-indigo-50 text-indigo-700`
      : `${linkBaseClasses} text-slate-600 hover:bg-slate-100 hover:text-slate-900`;

  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <NavLink
          to="/"
          className="text-base font-semibold tracking-tight text-slate-900"
        >
          Student Management
        </NavLink>

        <div className="flex items-center gap-1">
          <NavLink to="/" end className={getLinkClasses}>
            Students
          </NavLink>
          <NavLink to="/attendance" className={getLinkClasses}>
            Attendance
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;