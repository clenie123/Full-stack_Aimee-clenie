import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Department from "./pages/Department";
import Employee from "./pages/Employee";
import Salary from "./pages/Salary";
import Dashboard from "./pages/Dashboard";

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-gray-100">

        {/* SIDEBAR */}
        <div className="w-64 bg-gray-900 text-white p-5">
          <h1 className="text-xl font-bold mb-6">EPMS System</h1>

          <nav className="flex flex-col gap-3">
            <Link to="/" className="hover:bg-gray-700 p-2 rounded">Dashboard</Link>
            <Link to="/department" className="hover:bg-gray-700 p-2 rounded">Department</Link>
            <Link to="/employee" className="hover:bg-gray-700 p-2 rounded">Employee</Link>
            <Link to="/salary" className="hover:bg-gray-700 p-2 rounded">Salary</Link>
          </nav>
        </div>

        {/* CONTENT */}
        <div className="flex-1 p-6">

          <Routes>
            <Route path="/" element={<Dashboard/>} />
            <Route path="/department" element={<Department />} />
            <Route path="/employee" element={<Employee />} />
            <Route path="/salary" element={<Salary />} />
          </Routes>

        </div>

      </div>
    </BrowserRouter>
  );
}