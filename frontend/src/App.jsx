import { useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const [auth, setAuth] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <Navbar
        auth={auth}
        setAuth={setAuth}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      {!auth ? (
        <Login setAuth={setAuth} />
      ) : (
        <div className="flex">
          <Sidebar
            sidebarOpen={sidebarOpen}
            setSidebarOpen={setSidebarOpen}
          />

          <main className="flex-1 p-6 bg-slate-100 min-h-screen">
            <Dashboard />
          </main>
        </div>
      )}
    </>
  );
}
