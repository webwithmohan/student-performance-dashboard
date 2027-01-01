import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(
    localStorage.getItem("user") || sessionStorage.getItem("user")
  );

  function logout() {
    localStorage.removeItem("user");
    sessionStorage.removeItem("user");
    navigate("/", { replace: true });
  }

  return (
    <main className="min-h-screen bg-slate-50 p-8 text-slate-900">
      <h1 className="text-2xl font-bold capitalize">{user.role} dashboard</h1>
      <p className="mt-2">Logged in as {user.email}</p>
      <button onClick={logout} className="mt-6 rounded-lg bg-indigo-600 px-4 py-2 text-white">
        Log out
      </button>
    </main>
  );
}
