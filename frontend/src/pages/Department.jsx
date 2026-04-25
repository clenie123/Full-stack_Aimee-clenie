import { useEffect, useState } from "react";
import axios from "axios";

export default function Department() {
  const API = "http://localhost:3000/api/department";

  const [data, setData] = useState([]);
  const [editCode, setEditCode] = useState(null);

  const [form, setForm] = useState({
    departmentcode: "",
    departmentname: "",
    glossysalary: ""
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await axios.get(API);
    setData(res.data);
  };

  const resetForm = () => {
    setForm({
      departmentcode: "",
      departmentname: "",
      glossysalary: ""
    });
  };

  const handleAdd = async () => {
    await axios.post(API, form);
    resetForm();
    fetchData();
  };

  const handleEdit = (dep) => {
    setEditCode(dep.departmentcode);

    setForm({
      departmentcode: dep.departmentcode,
      departmentname: dep.departmentname,
      glossysalary: dep.glossysalary
    });
  };

  const handleUpdate = async () => {
    await axios.put(`${API}/${editCode}`, {
      departmentname: form.departmentname,
      glossysalary: form.glossysalary
    });

    setEditCode(null);
    resetForm();
    fetchData();
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchData();
  };

  return (
    <div>
      <h1 className="text-xl mb-4">Department</h1>

      {/* FORM */}
      <div className="flex gap-2 mb-4">

        <input
          value={form.departmentcode}
          placeholder="Depart Code"
          onChange={e=>setForm({...form,departmentcode:e.target.value})}
        />

        <input
          value={form.departmentname}
          placeholder="Depart Name"
          onChange={e=>setForm({...form,departmentname:e.target.value})}
        />

        <input
          value={form.glossysalary}
          placeholder="Gloss Salary"
          onChange={e=>setForm({...form,glossysalary:e.target.value})}
        />

        {!editCode ? (
          <button onClick={handleAdd} className="bg-blue-600 text-white px-4">
            Add
          </button>
        ) : (
          <>
            <button onClick={handleUpdate} className="bg-green-600 text-white px-4">
              Save Update
            </button>

            <button
              onClick={() => {
                setEditCode(null);
                resetForm();
              }}
              className="bg-gray-500 text-white px-4"
            >
              Cancel
            </button>
          </>
        )}

      </div>

      {/* TABLE */}
      <table className="w-full border">
        <thead>
          <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Salary</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {data.map(dep => (
            <tr key={dep.departmentcode} className="text-center border-t">
              <td>{dep.departmentcode}</td>
              <td>{dep.departmentname}</td>
              <td>{Math.round(dep.glossysalary)} FRW</td>
              <td>
                <button onClick={()=>handleEdit(dep)} className="bg-yellow-500 px-2 text-white">Edit</button>
                <button onClick={()=>handleDelete(dep.departmentcode)} className="bg-red-500 px-2 text-white ml-2">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}