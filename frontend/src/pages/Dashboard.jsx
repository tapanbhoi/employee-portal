import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { listEmployees } from "../api/employees";

export default function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    listEmployees({ limit: 100 })
      .then((data) => {
        setEmployees(data.items);
        setTotal(data.total);
      })
      .catch(() => {
        setEmployees([]);
        setTotal(0);
      });
  }, []);

  const stats = useMemo(() => {
    const active = employees.filter((employee) => employee.status === "active").length;
    const departments = new Set(employees.map((employee) => employee.department)).size;
    const payroll = employees.reduce((sum, employee) => sum + Number(employee.salary || 0), 0);
    return { active, departments, payroll };
  }, [employees]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-950">Dashboard</h1>
          <p className="text-sm text-slate-500">Workforce overview and recent employee records.</p>
        </div>
        <Link className="btn-primary" to="/employees/new">
          Add employee
        </Link>
      </div>
      <section className="grid gap-4 md:grid-cols-4">
        <Stat label="Total employees" value={total} />
        <Stat label="Active employees" value={stats.active} />
        <Stat label="Departments" value={stats.departments} />
        <Stat label="Monthly payroll" value={`$${stats.payroll.toLocaleString()}`} />
      </section>
      <section className="panel overflow-hidden">
        <div className="border-b border-slate-200 px-4 py-3">
          <h2 className="font-semibold text-slate-900">Recent employees</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <tbody className="divide-y divide-slate-100 bg-white">
              {employees.slice(0, 5).map((employee) => (
                <tr key={employee.id}>
                  <td className="px-4 py-3 font-medium">{employee.first_name} {employee.last_name}</td>
                  <td className="px-4 py-3 text-slate-600">{employee.department}</td>
                  <td className="px-4 py-3 text-slate-600">{employee.role}</td>
                  <td className="px-4 py-3 text-slate-600">{employee.status}</td>
                </tr>
              ))}
              {!employees.length && (
                <tr>
                  <td className="px-4 py-6 text-center text-slate-500" colSpan="4">
                    No employee records yet.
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

function Stat({ label, value }) {
  return (
    <div className="panel p-4">
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <p className="mt-2 text-2xl font-bold text-slate-950">{value}</p>
    </div>
  );
}
