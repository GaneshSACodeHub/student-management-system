import Navbar from "./components/common/Navbar";
import AppRoutes from "./routes/AppRoutes";

/**
 * Top-level application shell.
 *
 * Navbar is rendered once here, outside of <AppRoutes>, so it persists
 * across every route/page change instead of being re-mounted on navigation.
 */
function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main>
        <AppRoutes />
      </main>
    </div>
  );
}

export default App;