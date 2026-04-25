import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const API = "http://localhost:3000/api";

  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [salaries, setSalaries] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const dep = await axios.get(`${API}/department`);
    const emp = await axios.get(`${API}/employee`);
    const sal = await axios.get(`${API}/salary`);

    setDepartments(dep.data.slice(-5).reverse());
    setEmployees(emp.data.slice(-5).reverse());
    setSalaries(sal.data.slice(-5).reverse());
  };

  return (
    <div>

      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      {/* GRID */}
      <div className="grid grid-cols-3 gap-4">

        {/* DEPARTMENTS */}
        <div className="bg-white shadow p-4 rounded">
          <h2 className="font-bold mb-2">Recent Departments</h2>

          {departments.map((d) => (
            <div key={d.departmentcode} className="border-b py-1">
              <p>{d.departmentname}</p>
              <p className="text-sm text-gray-500">
                {Math.round(d.glossysalary)} FRW
              </p>
            </div>
          ))}
        </div>

        {/* EMPLOYEES */}
        <div className="bg-white shadow p-4 rounded">
          <h2 className="font-bold mb-2">Recent Employees</h2>

          {employees.map((e) => (
            <div key={e.employeenumber} className="border-b py-1">
              <p>{e.firstname} {e.lastname}</p>
              <p className="text-sm text-gray-500">
                {e.position}
              </p>
            </div>
          ))}
        </div>

        {/* SALARY */}
        <div className="bg-white shadow p-4 rounded">
          <h2 className="font-bold mb-2">Recent Salary</h2>

          {salaries.map((s) => (
            <div key={s.salaryid} className="border-b py-1">
              <p>{s.firstname} {s.lastname}</p>
              <p className="text-sm text-gray-500">
                {Math.round(s.netsalary)} FRW
              </p>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
}