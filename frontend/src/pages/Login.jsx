import { toast } from "react-toastify";

export default function Login({ setAuth }) {
  const handleLogin = () => {
    setAuth(true);
    toast.success("Login successful");
  };

  return (
    <div className="h-screen flex items-center justify-center bg-slate-100">
      <button
        onClick={handleLogin}
        className=" text-white px-6 py-3 rounded bg-purple-700"
      >
        Login
      </button>
    </div>
  );
}
