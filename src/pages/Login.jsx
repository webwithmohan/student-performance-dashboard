import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";

// Demo accounts only. Real apps must check passwords on a server.
const USERS = {
  student: { email: "student@demo.com", password: "student123" },
  teacher: { email: "teacher@demo.com", password: "teacher123" },
};

const input =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-100";

export default function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");

  if (localStorage.getItem("user") || sessionStorage.getItem("user")) {
    return <Navigate to="/dashboard" replace />;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const user = USERS[role];
    if (email.trim().toLowerCase() !== user.email || password !== user.password) {
      setError("Email or password is wrong for this role. Please try again.");
      return;
    }
    const store = remember ? localStorage : sessionStorage;
    store.setItem("user", JSON.stringify({ email: user.email, role }));
    navigate("/dashboard", { replace: true });
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 bg-gradient-to-br from-[#050b2b] via-[#111c5c] to-violet-900 p-4 text-slate-900">
      <header className="text-center text-white">
        <span className="text-5xl" aria-hidden="true">🎓</span>
        <h1 className="mt-2 text-2xl font-extrabold uppercase sm:text-3xl">
          Student Performance <span className="text-sky-400">Dashboard</span>
        </h1>
        <p className="mt-2 text-slate-300">Keep learning, keep growing.</p>
      </header>

      <form onSubmit={handleSubmit} className="w-full max-w-md space-y-6 rounded-4xl bg-white p-8 shadow-2xl">
        <div>
          <h2 className="text-2xl font-extrabold text-[#0b1452]">Login Here</h2>
          <p className="text-sm text-slate-500">Log in to see your results</p>
        </div>

        <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1">
          {Object.keys(USERS).map((r) => (
            <button
              key={r}
              type="button"
              aria-pressed={role === r}
              onClick={() => { setRole(r); setError(""); }}
              className={`rounded-lg py-2 capitalize ${role === r ? "bg-gradient-to-r from-blue-600 to-indigo-600 font-semibold text-white" : "text-slate-600"}`}
            >
              {r}
            </button>
          ))}
        </div>

        <label className="block space-y-1">
          <span className="text-sm font-medium">Email</span>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={input} />
        </label>

        <label className="block space-y-1">
          <span className="text-sm font-medium">Password</span>
          <input type={show ? "text" : "password"} required value={password} onChange={(e) => setPassword(e.target.value)} className={input} />
        </label>

        <div className="flex justify-between text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" className="accent-blue-600" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
            Remember me
          </label>
          <button type="button" onClick={() => setShow(!show)} className="text-violet-700">
            {show ? "Hide password" : "Show password"}
          </button>
        </div>

        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}

        <button type="submit" className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 py-3 font-semibold text-white hover:brightness-110">
          Log in
        </button>

        <p className="text-center text-sm text-slate-500">
          Demo: {USERS[role].email} / {USERS[role].password}
        </p>
      </form>
    </main>
  );
}