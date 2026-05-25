import { useState, useEffect } from 'react';
import { useAuth } from '../../store/AuthContext';
import { appointmentService } from '../../services';
import Layout from '../../components/Layout';

export default function DoctorDashboard() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    try {
      const res = await appointmentService.getAll();
      setAppointments(res.data.appointments || []);
    } catch {
      // API may not be available
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (apptId, newStatus) => {
    try {
      await appointmentService.updateStatus(apptId, newStatus);
      setAppointments((prev) =>
        prev.map((a) => (a.appt_id === apptId ? { ...a, status: newStatus } : a))
      );
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to update status');
    }
  };

  const statusColor = {
    pending: 'bg-amber-100 text-amber-700',
    confirmed: 'bg-teal-100 text-teal-700',
    completed: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700',
    no_show: 'bg-slate-100 text-slate-600',
  };

  const filtered = filter === 'all' ? appointments : appointments.filter((a) => a.status === filter);

  const todayCount = appointments.filter((a) => {
    const d = new Date(a.date_time);
    const today = new Date();
    return d.toDateString() === today.toDateString();
  }).length;

  return (
    <Layout>
      <div className="min-h-screen bg-slate-50 pb-12">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 md:px-8 py-10">
          <div className="max-w-7xl mx-auto">
            <p className="text-blue-200 text-sm font-medium mb-1">Doctor Dashboard</p>
            <h1 className="text-2xl md:text-3xl font-extrabold">Dr. {user?.name || 'Doctor'} 🩺</h1>
            <p className="text-blue-100 text-sm mt-1">{user?.email}</p>
          </div>
        </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { label: 'Today\'s Appointments', value: todayCount, icon: '📅', color: 'text-blue-600' },
            { label: 'Pending', value: appointments.filter((a) => a.status === 'pending').length, icon: '⏳', color: 'text-amber-600' },
            { label: 'Confirmed', value: appointments.filter((a) => a.status === 'confirmed').length, icon: '✅', color: 'text-teal-600' },
            { label: 'Total Patients', value: appointments.length, icon: '👥', color: 'text-indigo-600' },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">{s.icon}</span>
                <span className={`text-2xl font-extrabold ${s.color}`}>{s.value}</span>
              </div>
              <p className="text-xs text-slate-500 font-medium">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
          {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-sm font-semibold capitalize whitespace-nowrap cursor-pointer transition-all border-none ${filter === f
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-100'
                }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Appointments Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">Patient Appointments</h2>
            <span className="text-xs font-medium text-slate-400">{filtered.length} results</span>
          </div>

          {loading ? (
            <div className="p-10 text-center">
              <div className="inline-block w-8 h-8 border-2 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-10 text-center">
              <div className="text-4xl mb-3">📋</div>
              <p className="text-slate-500 text-sm">No appointments found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                    <th className="px-6 py-3 text-left font-semibold">Patient</th>
                    <th className="px-6 py-3 text-left font-semibold">Date & Time</th>
                    <th className="px-6 py-3 text-left font-semibold">Type</th>
                    <th className="px-6 py-3 text-left font-semibold">Symptom</th>
                    <th className="px-6 py-3 text-left font-semibold">Status</th>
                    <th className="px-6 py-3 text-left font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filtered.map((appt) => (
                    <tr key={appt.appt_id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4">
                        <p className="font-semibold text-slate-800">{appt.patient?.name || '—'}</p>
                        <p className="text-xs text-slate-400">{appt.patient?.phone || ''}</p>
                      </td>
                      <td className="px-6 py-4 text-slate-600">{new Date(appt.date_time).toLocaleString()}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${appt.type === 'urgent' ? 'bg-red-100 text-red-600' : 'bg-slate-100 text-slate-600'}`}>
                          {appt.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-500 max-w-[150px] truncate">{appt.symptom || '—'}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${statusColor[appt.status]}`}>
                          {appt.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          {appt.status === 'pending' && (
                            <button onClick={() => handleStatusChange(appt.appt_id, 'confirmed')} className="px-3 py-1 rounded-lg bg-teal-50 text-teal-600 text-xs font-semibold cursor-pointer border-none hover:bg-teal-100 transition-colors">
                              Confirm
                            </button>
                          )}
                          {(appt.status === 'confirmed') && (
                            <button onClick={() => handleStatusChange(appt.appt_id, 'completed')} className="px-3 py-1 rounded-lg bg-green-50 text-green-600 text-xs font-semibold cursor-pointer border-none hover:bg-green-100 transition-colors">
                              Complete
                            </button>
                          )}
                          {(appt.status === 'pending' || appt.status === 'confirmed') && (
                            <button onClick={() => handleStatusChange(appt.appt_id, 'cancelled')} className="px-3 py-1 rounded-lg bg-red-50 text-red-500 text-xs font-semibold cursor-pointer border-none hover:bg-red-100 transition-colors">
                              Cancel
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
      </div>
    </Layout>
  );
}
