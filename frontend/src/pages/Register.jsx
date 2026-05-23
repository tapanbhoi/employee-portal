import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

export default function Register() {
  const navigate = useNavigate();
  const { signUp } = useAuth();
  const [form, setForm] = useState({ full_name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await signUp(form);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to register account");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-8">
      <div className="panel w-full max-w-md p-6">
        <h1 className="text-2xl font-bold text-slate-950">Create account</h1>
        <p className="mt-1 text-sm text-slate-500">Register to access employee operations.</p>
        <form className="mt-6 space-y-4" onSubmit={onSubmit}>
          {error && <div className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>}
          <Field label="Full name" value={form.full_name} onChange={(full_name) => setForm({ ...form, full_name })} />
          <Field label="Email" type="email" value={form.email} onChange={(email) => setForm({ ...form, email })} />
          <Field
            label="Password"
            type="password"
            value={form.password}
            onChange={(password) => setForm({ ...form, password })}
          />
          <button className="btn-primary w-full" disabled={loading}>
            {loading ? "Creating account..." : "Register"}
          </button>
          <p className="text-center text-sm text-slate-600">
            Already registered?{" "}
            <Link className="font-semibold text-brand-700" to="/login">
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

function Field({ label, type = "text", value, onChange }) {
  return (
    <label className="block space-y-1">
      <span className="label">{label}</span>
      <input className="input" required type={type} value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}
