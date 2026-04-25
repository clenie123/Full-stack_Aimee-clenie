import { useEffect, useState } from "react";
import axios from "axios";

export default function Salary() {
  const API = "http://localhost:3000/api";

  const [data, setData] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    employeenumber: "",
    month: "",
    totaldeduction: ""
  });

  useEffect(() => {
    fetchSalary();
    fetchEmployees();
  }, []);

  const fetchSalary = async () => {
    const res = await axios.get(`${API}/salary`);
    setData(res.data);
  };

  const fetchEmployees = async () => {
    const res = await axios.get(`${API}/employee`);
    setEmployees(res.data);
  };

  // ADD
  const handleAdd = async () => {
    await axios.post(`${API}/salary`, form);
    setForm({ employeenumber: "", month: "", totaldeduction: "" });
    fetchSalary();
  };

  // DELETE
  const handleDelete = async (id) => {
    await axios.delete(`${API}/salary/${id}`);
    fetchSalary();
  };

  // OPEN UPDATE
  const handleEdit = (s) => {
    setEditId(s.salaryid);
    setForm({
      employeenumber: s.employeenumber,
      month: s.month,
      totaldeduction: s.totaldeduction
    });
  };

  // UPDATE
  const handleUpdate = async () => {
    await axios.put(`${API}/salary/${editId}`, {
      month: form.month,
      totaldeduction: form.totaldeduction
    });

    setEditId(null);
    setForm({ employeenumber: "", month: "", totaldeduction: "" });
    fetchSalary();
  };

  return (
    <div className="p-4">

      <h1 className="text-xl font-bold mb-4">Salary</h1>

      {/* ADD FORM */}
      {!editId && (
        <div className="flex gap-2 mb-4">

          {/* EMPLOYEE SELECT */}
          <select
            className="border p-2"
            value={form.employeenumber}
            onChange={(e) =>
              setForm({ ...form, employeenumber: e.target.value })
            }
          >
            <option value="">Select Employee</option>
            {employees.map((e) => (
              <option key={e.employeenumber} value={e.employeenumber}>
                {e.firstname} {e.lastname}
              </option>
            ))}
          </select>

          <input
            className="border p-2"
            placeholder="Month"
            value={form.month}
            onChange={(e) =>
              setForm({ ...form, month: e.target.value })
            }
          />

          <input
            className="border p-2"
            placeholder="Deduction"
            value={form.totaldeduction}
            onChange={(e) =>
              setForm({ ...form, totaldeduction: e.target.value })
            }
          />

          <button
            onClick={handleAdd}
            className="bg-blue-600 text-white px-4"
          >
            Add
          </button>
        </div>
      )}

      {/* UPDATE FORM (WHEN EDITING) */}
      {editId && (
        <div className="flex gap-2 mb-4 bg-yellow-100 p-2">

          <input
            className="border p-2"
            placeholder="Month"
            value={form.month}
            onChange={(e) =>
              setForm({ ...form, month: e.target.value })
            }
          />

          <input
            className="border p-2"
            placeholder="Deduction"
            value={form.totaldeduction}
            onChange={(e) =>
              setForm({ ...form, totaldeduction: e.target.value })
            }
          />

          <button
            onClick={handleUpdate}
            className="bg-green-600 text-white px-4"
          >
            Save Update
          </button>

          <button
            onClick={() => setEditId(null)}
            className="bg-gray-500 text-white px-4"
          >
            Cancel
          </button>
        </div>
      )}

      {/* TABLE */}
      <table className="w-full border">
        <thead>
          <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Month</th>
            <th>Net Salary</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {data.map((s) => (
            <tr key={s.salaryid} className="text-center border-t">

              <td>{s.firstname} {s.lastname}</td>
              <td>{s.departmentname}</td>
              <td>{s.month}</td>
              <td className="font-bold text-green-600">
                {Math.round(s.netsalary)} FRW
              </td>

              <td>
                <button
                  onClick={() => handleEdit(s)}
                  className="bg-yellow-500 text-white px-2"
                >
                  Update
                </button>

                <button
                  onClick={() => handleDelete(s.salaryid)}
                  className="bg-red-500 text-white px-2 ml-2"
                >
                  Delete
                </button>
              </td>

            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}