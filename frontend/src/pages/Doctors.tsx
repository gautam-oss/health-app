import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import client from '../api/client';

interface Doctor {
  id: number;
  full_name: string;
  specialization: string;
  experience_years: number;
  rating: number;
}

export default function Doctors() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    client.get('/doctors/').then(res => setDoctors(res.data));
  }, []);

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-blue-600">Available Doctors</h2>
          <div className="space-x-3">
            <button onClick={() => navigate('/appointments')} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">My Appointments</button>
            <button onClick={logout} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">Logout</button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {doctors.map(doc => (
            <div key={doc.id} className="bg-white p-4 rounded shadow">
              <h3 className="text-lg font-semibold">{doc.full_name}</h3>
              <p className="text-gray-600">{doc.specialization}</p>
              <p className="text-sm text-gray-500">{doc.experience_years} years experience</p>
              <p className="text-sm text-yellow-500">★ {doc.rating}</p>
              <button onClick={() => navigate(`/book/${doc.id}`)}
                className="mt-3 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Book Appointment</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
