import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock } from "react-icons/fa";
import { useAuth } from "../context/AuthContext.jsx";

function Login() {
  const { isLoggedIn, login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  if (isLoggedIn) {
    return <Navigate to="/home" replace />;
  }

  const updateField = (field, value) => {
    setError("");
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const result = login(form);

    if (!result.ok) {
      setError(result.error);
      return;
    }

    navigate("/home", { replace: true });
  };

  return (
    <main className="grid min-h-screen place-items-center bg-gradient-to-br from-slate-100 via-white to-red-50 px-4 py-10">
      <section className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-soft md:grid-cols-2">
        <div className="hidden bg-ink p-10 text-white md:grid md:content-end">
          <p className="mb-3 text-sm font-bold uppercase text-red-200">Food Ordering Website</p>
          <h1 className="text-4xl font-black leading-tight">Order your favorite food in minutes.</h1>
          <p className="mt-4 text-slate-200">
            Login first, browse the menu, add items to cart, and review your total bill.
          </p>
        </div>

        <form className="space-y-6 p-8 sm:p-10" onSubmit={handleSubmit}>
          <div>
            <p className="text-sm font-bold uppercase text-brand">Welcome</p>
            <h2 className="mt-2 text-3xl font-black text-slate-900">Login</h2>
            <p className="mt-2 text-slate-500">Enter the registered credentials to continue.</p>
          </div>

          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-slate-700">Email</span>
            <div className="flex items-center gap-3 rounded-xl border border-slate-300 px-4 py-3">
              <FaEnvelope className="text-slate-400" />
              <input
                className="w-full outline-none"
                type="text"
                inputMode="email"
                placeholder="varshithg94@gmail.com"
                value={form.email}
                onChange={(event) => updateField("email", event.target.value)}
              />
            </div>
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-slate-700">Password</span>
            <div className="flex items-center gap-3 rounded-xl border border-slate-300 px-4 py-3">
              <FaLock className="text-slate-400" />
              <input
                className="w-full outline-none"
                type="password"
                placeholder="Enter password"
                value={form.password}
                onChange={(event) => updateField("password", event.target.value)}
              />
            </div>
          </label>

          {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-brand">{error}</p>}

          <button className="w-full rounded-xl bg-brand px-5 py-3 font-bold text-white" type="submit">
            Login
          </button>
        </form>
      </section>
    </main>
  );
}

export default Login;
