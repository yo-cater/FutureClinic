import React from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../api/api';

async function fetchAppointments() {
  const res = await api.get('/appointments');
  return res.data;
}

export default function Appointments() {
  const { data, isLoading, error } = useQuery(['appointments'], fetchAppointments);

  return (
    <div className="max-w-4xl mx-auto bg-white p-6 rounded shadow">
      <h1 className="text-xl font-semibold mb-4">Appointments</h1>
      {isLoading && <div>Loading...</div>}
      {error && <div className="text-red-600">Error loading appointments</div>}
      <ul>
        {data && data.map((a: any) => (
          <li key={a.id} className="p-2 border-b">
            {new Date(a.startTime).toLocaleString()} — {a.patient?.firstName} {a.patient?.lastName} — {a.status}
          </li>
        ))}
      </ul>
    </div>
  );
}
