import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../providers/AuthProvider';

export default function Dashboard() {
  const { user, logout } = useAuth();
  return (
    <div className="max-w-4xl mx-auto bg-white p-6 rounded shadow">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <div>
          <span className="mr-4">{user?.email}</span>
          <button onClick={logout} className="px-3 py-1 bg-red-500 text-white rounded">Logout</button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Link to="/patients" className="p-4 bg-gray-100 rounded">Patients</Link>
        <Link to="/appointments" className="p-4 bg-gray-100 rounded">Appointments</Link>
        <div className="p-4 bg-gray-100 rounded">Reports (future)</div>
      </div>
    </div>
  );
}
