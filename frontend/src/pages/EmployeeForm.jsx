import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { createEmployee, getEmployee, updateEmployee } from "../api/employees";

const initialForm = {
  first_name: "",
  last_name: "",
  email: "",
  department: "",
  role: "",
  salary: "",
  hire_date: "",
  status: "active"
};

export default function EmployeeForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isEdit) return;
    getEmployee(id).then((employee) => {
      setForm({
        first_name: employee.first_name,
        last_name: employee.last_name,
        email: employee.email,
        department: employee.department,
        role: employee.role,
        salary: employee.salary,
        hire_date: employee.hire_date,
        status: employee.status
      });
    });
  }, [id, isEdit]);

  const updateField = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  const onSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (isEdit) {
        await updateEmployee(id, form);
      } else {
        await createEmployee(form);
      }
      navigate("/employees");
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to save employee");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div>
        <Link className="text-sm font-semibold text-brand-700" to="/employees">
          Back to employees
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-slate-950">{isEdit ? "Edit employee" : "Add employee"}</h1>
      </div>
      <form className="panel grid gap-4 p-5 sm:grid-cols-2" onSubmit={onSubmit}>
        {error && <div className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700 sm:col-span-2">{error}</div>}
        <Field label="First name" value={form.first_name} onChange={(value) => updateField("first_name", value)} />
        <Field label="Last name" value={form.last_name} onChange={(value) => updateField("last_name", value)} />
        <Field label="Email" type="email" value={form.email} onChange={(value) => updateField("email", value)} />
        <Field label="Department" value={form.department} onChange={(value) => updateField("department", value)} />
        <Field label="Role" value={form.role} onChange={(value) => updateField("role", value)} />
        <Field label="Salary" type="number" value={form.salary} onChange={(value) => updateField("salary", value)} />
        <Field label="Hire date" type="date" value={form.hire_date} onChange={(value) => updateField("hire_date", value)} />
        <label className="block space-y-1">
          <span className="label">Status</span>
          <select className="input" value={form.status} onChange={(event) => updateField("status", event.target.value)}>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="on_leave">On leave</option>
          </select>
        </label>
        <div className="flex justify-end gap-3 sm:col-span-2">
          <Link className="btn-secondary" to="/employees">
            Cancel
          </Link>
          <button className="btn-primary" disabled={loading}>
            {loading ? "Saving..." : "Save employee"}
          </button>
        </div>
      </form>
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
