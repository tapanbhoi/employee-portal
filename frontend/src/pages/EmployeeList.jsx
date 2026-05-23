import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { deleteEmployee, listEmployees } from "../api/employees";

export default function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [filters, setFilters] = useState({ search: "", department: "", status: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadEmployees = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await listEmployees({
        search: filters.search || undefined,
        department: filters.department || undefined,
        status: filters.status || undefined,
        limit: 100
      });
      setEmployees(data.items);
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to load employees");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const onDelete = async (id) => {
    if (!confirm("Delete this employee?")) return;
    await deleteEmployee(id);
    await loadEmployees();
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-950">Employees</h1>
          <p className="text-sm text-slate-500">Search, filter, add, edit, and remove employee records.</p>
        </div>
        <Link className="btn-primary" to="/employees/new">
          Add employee
        </Link>
      </div>

      <form
        className="panel grid gap-3 p-4 md:grid-cols-[1fr_220px_180px_auto]"
        onSubmit={(event) => {
          event.preventDefault();
          loadEmployees();
        }}
      >
        <input
          className="input"
          placeholder="Search name, email, or role"
          value={filters.search}
          onChange={(event) => setFilters({ ...filters, search: event.target.value })}
        />
        <input
          className="input"
          placeholder="Department"
          value={filters.department}
          onChange={(event) => setFilters({ ...filters, department: event.target.value })}
        />
        <select className="input" value={filters.status} onChange={(event) => setFilters({ ...filters, status: event.target.value })}>
          <option value="">All statuses</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="on_leave">On leave</option>
        </select>
        <button className="btn-secondary" disabled={loading}>
          {loading ? "Loading..." : "Apply"}
        </button>
      </form>

      {error && <div className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>}

      <section className="panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-100 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Employee</th>
                <th className="px-4 py-3">Department</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Salary</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {employees.map((employee) => (
                <tr key={employee.id}>
                  <td className="px-4 py-3">
                    <div className="font-medium text-slate-950">{employee.first_name} {employee.last_name}</div>
                    <div className="text-slate-500">{employee.email}</div>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{employee.department}</td>
                  <td className="px-4 py-3 text-slate-600">{employee.role}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">{employee.status}</span>
                  </td>
                  <td className="px-4 py-3 text-slate-600">${Number(employee.salary).toLocaleString()}</td>
                  <td className="px-4 py-3 text-right">
                    <Link className="font-semibold text-brand-700" to={`/employees/${employee.id}/edit`}>
                      Edit
                    </Link>
                    <button className="ml-4 font-semibold text-red-600" type="button" onClick={() => onDelete(employee.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {!employees.length && (
                <tr>
                  <td className="px-4 py-6 text-center text-slate-500" colSpan="6">
                    No employees found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
