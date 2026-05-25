import { useState, useEffect } from 'react';
import { useAuth } from '../../store/AuthContext';
import { appointmentService } from '../../services';
import Layout from '../../components/Layout';

export default function DoctorAppointments() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [message, setMessage] = useState(null);
  const [selectedAppt, setSelectedAppt] = useState(null);

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    setLoading(true);
    try {
      const res = await appointmentService.getAll();
      setAppointments(res.data.appointments || []);
    } catch {
      setMessage({ type: 'error', text: 'Failed to load appointments.' });
    } finally {
      setLoading(false);
    }
  };

  const handleStatus = async (apptId, newStatus) => {
    try {
      await appointmentService.updateStatus(apptId, newStatus);
      setAppointments(prev =>
        prev.map(a => a.appt_id === apptId ? { ...a, status: newStatus } : a)
      );
      setMessage({ type: 'success', text: `Appointment marked as "${newStatus}".` });
      setSelectedAppt(null);
      setTimeout(() => setMessage(null), 3000);
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.error || 'Failed to update status.' });
    }
  };

  const statusConfig = {
    pending:   { label: 'Pending',   bg: 'bg-amber-100',  text: 'text-amber-700',  dot: 'bg-amber-400' },
    confirmed: { label: 'Confirmed', bg: 'bg-teal-100',   text: 'text-teal-700',   dot: 'bg-teal-500'  },
    completed: { label: 'Completed', bg: 'bg-green-100',  text: 'text-green-700',  dot: 'bg-green-500' },
    cancelled: { label: 'Cancelled', bg: 'bg-red-100',    text: 'text-red-700',    dot: 'bg-red-400'   },
    no_show:   { label: 'No Show',   bg: 'bg-slate-100',  text: 'text-slate-600',  dot: 'bg-slate-400' },
  };

  const filtered = filter === 'all' ? appointments : appointments.filter(a => a.status === filter);

  const stats = [
    { label: "Today",     icon: '📅', color: 'text-blue-600',  value: appointments.filter(a => new Date(a.date_time).toDateString() === new Date().toDateString()).length },
    { label: "Pending",   icon: '⏳', color: 'text-amber-600', value: appointments.filter(a => a.status === 'pending').length },
    { label: "Confirmed", icon: '✅', color: 'text-teal-600',  value: appointments.filter(a => a.status === 'confirmed').length },
    { label: "Completed", icon: '🎉', color: 'text-green-600', value: appointments.filter(a => a.status === 'completed').length },
  ];

  return (
    <Layout>
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-blue-700 text-white px-4 py-6 sm:px-6 sm:py-8 md:px-10 md:py-10">
        <p className="text-blue-200 text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-1">Doctor Portal</p>
        <h1 className="text-lg sm:text-2xl md:text-3xl font-extrabold leading-tight">Patient Appointments 🗓️</h1>
        <p className="text-blue-100 text-xs sm:text-sm mt-1">Manage, confirm, and complete your scheduled patients</p>
      </div>

      <div className="p-3 sm:p-5 md:p-8 max-w-7xl mx-auto space-y-4 sm:space-y-6">

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4">
          {stats.map(s => (
            <div key={s.label} className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-5 shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-1 sm:mb-2">
                <span className="text-lg sm:text-2xl">{s.icon}</span>
                <span className={`text-lg sm:text-2xl font-extrabold ${s.color}`}>{s.value}</span>
              </div>
              <p className="text-[10px] sm:text-xs text-slate-500 font-medium">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Alert */}
        {message && (
          <div className={`p-3 sm:p-4 rounded-xl text-sm font-medium flex justify-between items-center ${
            message.type === 'success' ? 'bg-green-50 border border-green-200 text-green-700' : 'bg-red-50 border border-red-200 text-red-600'
          }`}>
            <span>{message.text}</span>
            <button onClick={() => setMessage(null)} className="font-extrabold cursor-pointer border-none bg-transparent hover:opacity-75">×</button>
          </div>
        )}

        {/* Filter Tabs + Table */}
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-4 py-3 sm:px-6 sm:py-5 border-b border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-sm sm:text-lg font-bold text-slate-900">All Appointments</h2>
              <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5">{filtered.length} records shown</p>
            </div>
            {/* Filter chips */}
            <div className="flex gap-1.5 flex-wrap">
              {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3 py-1.5 rounded-lg text-[10px] sm:text-xs font-bold capitalize cursor-pointer border-none transition-all ${
                    filter === f ? 'bg-blue-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="p-10 text-center">
              <div className="inline-block w-8 h-8 border-2 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-10 sm:p-16 text-center">
              <div className="text-5xl mb-4">📋</div>
              <h3 className="font-bold text-base text-slate-700">No appointments found</h3>
              <p className="text-xs text-slate-400 mt-1">Try switching the filter above.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-100">
                    <th className="px-4 sm:px-6 py-3 text-left font-semibold">Patient</th>
                    <th className="px-4 sm:px-6 py-3 text-left font-semibold">Date & Time</th>
                    <th className="px-4 sm:px-6 py-3 text-left font-semibold">Type</th>
                    <th className="px-4 sm:px-6 py-3 text-left font-semibold">Symptoms</th>
                    <th className="px-4 sm:px-6 py-3 text-left font-semibold">Status</th>
                    <th className="px-4 sm:px-6 py-3 text-left font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filtered.map(appt => {
                    const sc = statusConfig[appt.status] || statusConfig.pending;
                    const isToday = new Date(appt.date_time).toDateString() === new Date().toDateString();
                    return (
                      <tr
                        key={appt.appt_id}
                        onClick={() => setSelectedAppt(selectedAppt?.appt_id === appt.appt_id ? null : appt)}
                        className={`hover:bg-blue-50/30 transition-colors cursor-pointer ${isToday ? 'bg-blue-50/20' : ''}`}
                      >
                        <td className="px-4 sm:px-6 py-4">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold text-xs shrink-0">
                              {appt.patient?.name?.[0]?.toUpperCase() || 'P'}
                            </div>
                            <div>
                              <p className="font-semibold text-slate-900 text-sm">{appt.patient?.name || 'Unknown'}</p>
                              <p className="text-[10px] text-slate-400">{appt.patient?.phone || appt.patient?.email || ''}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 sm:px-6 py-4">
                          <p className="font-medium text-slate-700 text-sm">
                            {new Date(appt.date_time).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                          </p>
                          <p className="text-[10px] text-slate-400">
                            {new Date(appt.date_time).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                            {isToday && <span className="ml-1.5 px-1.5 py-0.5 bg-blue-100 text-blue-600 font-bold rounded-md text-[9px] uppercase">Today</span>}
                          </p>
                        </td>
                        <td className="px-4 sm:px-6 py-4">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold capitalize ${
                            appt.type === 'urgent' ? 'bg-red-100 text-red-600'
                            : appt.type === 'online' ? 'bg-purple-100 text-purple-600'
                            : 'bg-slate-100 text-slate-600'
                          }`}>
                            {appt.type === 'urgent' ? '🚨 ' : appt.type === 'online' ? '💻 ' : '🏥 '}
                            {appt.type}
                          </span>
                        </td>
                        <td className="px-4 sm:px-6 py-4 text-xs text-slate-500 max-w-[130px]">
                          <span className="truncate block" title={appt.symptom || ''}>{appt.symptom || '—'}</span>
                        </td>
                        <td className="px-4 sm:px-6 py-4">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold ${sc.bg} ${sc.text}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`}></span>
                            {sc.label}
                          </span>
                        </td>
                        <td className="px-4 sm:px-6 py-4">
                          <div className="flex gap-1.5 flex-wrap" onClick={e => e.stopPropagation()}>
                            {appt.status === 'pending' && (
                              <button
                                onClick={() => handleStatus(appt.appt_id, 'confirmed')}
                                className="px-2.5 py-1 rounded-lg bg-teal-50 text-teal-600 text-[10px] sm:text-xs font-bold cursor-pointer border-none hover:bg-teal-100 transition-colors"
                              >
                                ✅ Confirm
                              </button>
                            )}
                            {appt.status === 'confirmed' && (
                              <button
                                onClick={() => handleStatus(appt.appt_id, 'completed')}
                                className="px-2.5 py-1 rounded-lg bg-green-50 text-green-700 text-[10px] sm:text-xs font-bold cursor-pointer border-none hover:bg-green-100 transition-colors"
                              >
                                🎉 Complete
                              </button>
                            )}
                            {(appt.status === 'pending' || appt.status === 'confirmed') && (
                              <button
                                onClick={() => handleStatus(appt.appt_id, 'cancelled')}
                                className="px-2.5 py-1 rounded-lg bg-red-50 text-red-500 text-[10px] sm:text-xs font-bold cursor-pointer border-none hover:bg-red-100 transition-colors"
                              >
                                ✕ Cancel
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Patient Detail Drawer (click a row to expand) */}
        {selectedAppt && (
          <div className="bg-white rounded-2xl border border-blue-100 shadow-lg p-6 space-y-4 border-l-4 border-l-blue-500">
            <div className="flex justify-between items-start">
              <h3 className="font-extrabold text-slate-800 text-base">📋 Appointment Detail</h3>
              <button onClick={() => setSelectedAppt(null)} className="text-slate-400 hover:text-slate-600 bg-transparent border-none cursor-pointer font-bold text-xl">×</button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="bg-slate-50 rounded-xl p-3">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Patient</p>
                <p className="font-semibold text-slate-800 mt-0.5">{selectedAppt.patient?.name || '—'}</p>
                <p className="text-xs text-slate-500">{selectedAppt.patient?.phone || ''}</p>
              </div>
              <div className="bg-slate-50 rounded-xl p-3">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Date & Time</p>
                <p className="font-semibold text-slate-800 mt-0.5">{new Date(selectedAppt.date_time).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                <p className="text-xs text-slate-500">{new Date(selectedAppt.date_time).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</p>
              </div>
              <div className="bg-slate-50 rounded-xl p-3">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Clinic</p>
                <p className="font-semibold text-slate-800 mt-0.5">{selectedAppt.clinic?.name || '—'}</p>
                <p className="text-xs text-slate-500">{selectedAppt.clinic?.address || ''}</p>
              </div>
              <div className="bg-slate-50 rounded-xl p-3 col-span-2 sm:col-span-3">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Symptoms / Notes</p>
                <p className="text-sm text-slate-700 mt-1 leading-relaxed">{selectedAppt.symptom || 'No symptoms recorded.'}</p>
              </div>
            </div>
            <div className="flex gap-2 flex-wrap pt-2 border-t border-slate-100">
              {selectedAppt.status === 'pending' && (
                <button onClick={() => handleStatus(selectedAppt.appt_id, 'confirmed')} className="px-4 py-2 rounded-xl bg-teal-600 text-white font-bold text-xs cursor-pointer border-none hover:bg-teal-700 transition-colors">✅ Confirm Appointment</button>
              )}
              {selectedAppt.status === 'confirmed' && (
                <button onClick={() => handleStatus(selectedAppt.appt_id, 'completed')} className="px-4 py-2 rounded-xl bg-green-600 text-white font-bold text-xs cursor-pointer border-none hover:bg-green-700 transition-colors">🎉 Mark Complete</button>
              )}
              {(selectedAppt.status === 'pending' || selectedAppt.status === 'confirmed') && (
                <button onClick={() => handleStatus(selectedAppt.appt_id, 'cancelled')} className="px-4 py-2 rounded-xl bg-red-50 text-red-600 font-bold text-xs cursor-pointer border border-red-200 hover:bg-red-100 transition-colors">✕ Cancel</button>
              )}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
