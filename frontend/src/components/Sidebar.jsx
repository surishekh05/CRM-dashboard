import { NavLink } from "react-router-dom";
import { LayoutDashboard, Users, BarChart3, X } from "lucide-react";

export default function Sidebar({ sidebarOpen, setSidebarOpen }) {
  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`
          fixed md:static z-50
          bg-slate-900 text-white w-64 min-h-screen p-4
          transform transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        {/* Mobile close button */}
        <div className="flex justify-between items-center mb-6 md:hidden">
          <h2 className="text-lg font-semibold">Menu</h2>
          <button onClick={() => setSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <nav className="flex flex-col gap-2">
          <NavLink
            to="/"
            className="flex items-center gap-3 px-4 py-2 rounded hover:bg-slate-800"
            onClick={() => setSidebarOpen(false)}
          >
            <LayoutDashboard size={18} />
            Dashboard
          </NavLink>

          <NavLink
            to="/leads"
            className="flex items-center gap-3 px-4 py-2 rounded hover:bg-slate-800"
            onClick={() => setSidebarOpen(false)}
          >
            <Users size={18} />
            Leads
          </NavLink>

          <NavLink
            to="/analytics"
            className="flex items-center gap-3 px-4 py-2 rounded hover:bg-slate-800"
            onClick={() => setSidebarOpen(false)}
          >
            <BarChart3 size={18} />
            Analytics
          </NavLink>
        </nav>
      </aside>
    </>
  );
}
