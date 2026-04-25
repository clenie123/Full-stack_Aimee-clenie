import { useEffect, useState } from "react";
import axios from "axios";

export default function Employee() {
  const API = "http://localhost:3000/api";

  const [data, setData] = useState([]);
  const [departments, setDepartments] = useState([]);

  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    departmentcode: "",
    firstname: "",
    lastname: "",
    position: "",
    address: "",
    telephone: "",
    gender: "",
    hiredate: ""
  });

  useEffect(() => {
    fetchEmployees();
    fetchDepartments();
  }, []);

  const fetchEmployees = async () => {
    const res = await axios.get(`${API}/employee`);
    setData(res.data);
  };

  const fetchDepartments = async () => {
    const res = await axios.get(`${API}/department`);
    setDepartments(res.data);
  };

  const resetForm = () => {
    setForm({
      departmentcode: "",
      firstname: "",
      lastname: "",
      position: "",
      address: "",
      telephone: "",
      gender: "",
      hiredate: ""
    });
  };

  const handleAdd = async () => {
    await axios.post(`${API}/employee`, form);
    resetForm();
    fetchEmployees();
  };

  const handleEdit = (emp) => {
    setEditId(emp.employeenumber);

    setForm({
      departmentcode: emp.departmentcode,
      firstname: emp.firstname,
      lastname: emp.lastname,
      position: emp.position,
      address: emp.address,
      telephone: emp.telephone,
      gender: emp.gender,
      hiredate: emp.hiredate?.split("T")[0]
    });
  };

  const handleUpdate = async () => {
    await axios.put(`${API}/employee/${editId}`, form);
    setEditId(null);
    resetForm();
    fetchEmployees();
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API}/employee/${id}`);
    fetchEmployees();
  };

  return (
    <div>
      <h1 className="text-xl mb-4">Employee</h1>

      {/* FORM */}
      <div className="grid grid-cols-3 gap-2 mb-4">

        <select
          value={form.departmentcode}
          onChange={(e) =>
            setForm({ ...form, departmentcode: e.target.value })
          }
          className="border p-2"
        >
          <option value="">Select Department</option>
          {departments.map((d) => (
            <option key={d.departmentcode} value={d.departmentcode}>
              {d.departmentname}
            </option>
          ))}
        </select>

        <input value={form.firstname} placeholder="First"
          onChange={e=>setForm({...form,firstname:e.target.value})} />

        <input value={form.lastname} placeholder="Last"
          onChange={e=>setForm({...form,lastname:e.target.value})} />

        <input value={form.position} placeholder="Position"
          onChange={e=>setForm({...form,position:e.target.value})} />

        <input value={form.address} placeholder="Address"
          onChange={e=>setForm({...form,address:e.target.value})} />

        <input value={form.telephone} placeholder="Phone"
          onChange={e=>setForm({...form,telephone:e.target.value})} />

        <input value={form.gender} placeholder="Gender"
          onChange={e=>setForm({...form,gender:e.target.value})} />

        <input type="date" value={form.hiredate}
          onChange={e=>setForm({...form,hiredate:e.target.value})} />

        {!editId ? (
          <button onClick={handleAdd} className="bg-blue-600 text-white col-span-3">
            Add
          </button>
        ) : (
          <div className="flex gap-2 col-span-3">
            <button onClick={handleUpdate} className="bg-green-600 text-white px-4">
              Save Update
            </button>

            <button
              onClick={() => {
                setEditId(null);
                resetForm();
              }}
              className="bg-gray-500 text-white px-4"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      {/* TABLE */}
      <table className="w-full border">
        <thead>
          <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {data.map(emp => (
            <tr key={emp.employeenumber} className="text-center border-t">
              <td>{emp.firstname} {emp.lastname}</td>
              <td>{emp.departmentcode}</td>
              <td>
                <button onClick={()=>handleEdit(emp)} className="bg-yellow-500 px-2 text-white">Edit</button>
                <button onClick={()=>handleDelete(emp.employeenumber)} className="bg-red-500 px-2 text-white ml-2">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}