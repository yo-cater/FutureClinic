import React from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../api/api';

async function fetchPatients() {
  const res = await api.get('/patients');
  return res.data;
}

export default function Patients() {
  const { data, isLoading, error } = useQuery(['patients'], fetchPatients);

  return (
    <div className="max-w-4xl mx-auto bg-white p-6 rounded shadow">
      <h1 className="text-xl font-semibold mb-4">Patients</h1>
      {isLoading && <div>Loading...</div>}
      {error && <div className="text-red-600">Error loading patients</div>}
      <ul>
        {data && data.map((p: any) => (
          <li key={p.id} className="p-2 border-b">{p.firstName} {p.lastName} — {p.email}</li>
        ))}
      </ul>
    </div>
  );
}
