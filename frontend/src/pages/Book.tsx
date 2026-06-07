import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import client from '../api/client';

export default function Book() {
  const { doctorId } = useParams();
  const [scheduledAt, setScheduledAt] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await client.post('/appointments/', {
        doctor_id: Number(doctorId),
        scheduled_at: new Date(scheduledAt).toISOString(),
        notes,
      });
      navigate('/appointments');
    } catch {
      setError('Booking failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-blue-600">Book Appointment</h2>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="datetime-local" value={scheduledAt}
            onChange={e => setScheduledAt(e.target.value)} className="w-full border p-2 rounded" required />
          <textarea placeholder="Notes (optional)" value={notes}
            onChange={e => setNotes(e.target.value)} className="w-full border p-2 rounded" rows={3} />
          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Confirm Booking</button>
          <button type="button" onClick={() => navigate('/doctors')} className="w-full bg-gray-300 text-gray-700 py-2 rounded hover:bg-gray-400">Back</button>
        </form>
      </div>
    </div>
  );
}
