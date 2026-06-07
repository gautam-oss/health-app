import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import client from '../api/client';

interface Appointment {
  id: number;
  doctor_id: number;
  scheduled_at: string;
  status: string;
  notes: string;
}

export default function Appointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    client.get('/appointments/').then(res => setAppointments(res.data));
  }, []);

  const cancel = async (id: number) => {
    await client.delete(`/appointments/${id}`);
    setAppointments(appointments.filter(a => a.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-blue-600">My Appointments</h2>
          <button onClick={() => navigate('/doctors')} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Back to Doctors</button>
        </div>
        {appointments.length === 0 ? (
          <p className="text-gray-500">No appointments yet.</p>
        ) : (
          <div className="space-y-4">
            {appointments.map(appt => (
              <div key={appt.id} className="bg-white p-4 rounded shadow">
                <p className="font-semibold">Doctor ID: {appt.doctor_id}</p>
                <p className="text-gray-600">Date: {new Date(appt.scheduled_at).toLocaleString()}</p>
                <p className="text-sm text-gray-500">Status: <span className={appt.status === 'booked' ? 'text-green-600' : 'text-red-500'}>{appt.status}</span></p>
                {appt.notes && <p className="text-sm text-gray-500">Notes: {appt.notes}</p>}
                {appt.status === 'booked' && (
                  <button onClick={() => cancel(appt.id)} className="mt-3 bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600">Cancel</button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
