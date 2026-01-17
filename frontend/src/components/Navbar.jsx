import { Menu } from "lucide-react";

export default function Navbar({
  auth,
  setAuth,
  sidebarOpen,
  setSidebarOpen,
}) {
  return (
    <nav className="bg-slate-900 text-white px-4 py-3 flex items-center justify-between">
      {/* Left: Hamburger + Title */}
      <div className="flex items-center gap-3">
        {auth && (
          <button
            className="md:hidden"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <Menu size={24} />
          </button>
        )}

        <h1 className="text-lg md:text-xl font-bold">
          CRM Dashboard
        </h1>
      </div>

      {/* Right: Logout */}
      {auth && (
        <button
          onClick={() => setAuth(false)}
          className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded"
        >
          Logout
        </button>
      )}
    </nav>
  );
}
