import { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { clinicAdminService, appointmentService } from '../../services';

export default function BookingReports() {
  const clinicId = 1;

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);

  // Filters
  const [filterStatus, setFilterStatus] = useState('');
  const [filterType, setFilterType] = useState('');

  useEffect(() => {
    loadBookings();
  }, [filterStatus, filterType]);

  const loadBookings = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filterStatus) params.status = filterStatus;
      if (filterType) params.type = filterType;
      const res = await clinicAdminService.getBookings(clinicId, params);
      setBookings(res.data.appointments || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (apptId, newStatus) => {
    try {
      await appointmentService.updateStatus(apptId, newStatus);
      setMessage({ type: 'success', text: `Appointment status updated to "${newStatus}".` });
      loadBookings();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.error || 'Failed to update status.' });
    }
  };

  const statusColor = {
    pending: 'bg-amber-100 text-amber-700',
    confirmed: 'bg-teal-100 text-teal-700',
    completed: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700',
    no_show: 'bg-slate-100 text-slate-600',
  };

  const pending = bookings.filter((b) => b.status === 'pending').length;
  const confirmed = bookings.filter((b) => b.status === 'confirmed').length;
  const completed = bookings.filter((b) => b.status === 'completed').length;
  const cancelled = bookings.filter((b) => b.status === 'cancelled').length;

  return (
    <Layout>
      {/* Header */}
      <div className="bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-600 text-white px-4 py-6 sm:px-6 sm:py-8 md:px-10 md:py-10">
        <p className="text-violet-200 text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-1">Clinic Admin</p>
        <h1 className="text-lg sm:text-2xl md:text-3xl font-extrabold leading-tight">Booking Reports 📊</h1>
        <p className="text-violet-100 text-xs sm:text-sm mt-1">View and manage all patient appointments</p>
      </div>

      <div className="p-3 sm:p-5 md:p-8 max-w-7xl mx-auto space-y-4 sm:space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4">
          {[
            { label: 'Pending', value: pending, icon: '⏳', color: 'text-amber-600' },
            { label: 'Confirmed', value: confirmed, icon: '✅', color: 'text-teal-600' },
            { label: 'Completed', value: completed, icon: '🎉', color: 'text-green-600' },
            { label: 'Cancelled', value: cancelled, icon: '❌', color: 'text-red-600' },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-5 shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-1 sm:mb-2">
                <span className="text-lg sm:text-2xl">{s.icon}</span>
                <span className={`text-lg sm:text-2xl font-extrabold ${s.color}`}>{s.value}</span>
              </div>
              <p className="text-[10px] sm:text-xs text-slate-500 font-medium">{s.label}</p>
            </div>
          ))}
        </div>

        {message && (
          <div className={`p-3 sm:p-4 rounded-xl text-sm font-medium flex justify-between items-center ${
            message.type === 'success' ? 'bg-green-50 border border-green-200 text-green-700' : 'bg-red-50 border border-red-200 text-red-600'
          }`}>
            <span>{message.text}</span>
            <button onClick={() => setMessage(null)} className="font-extrabold cursor-pointer border-none bg-transparent hover:opacity-75">×</button>
          </div>
        )}

        {/* Filters + Table */}
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-4 py-3 sm:px-6 sm:py-5 border-b border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-sm sm:text-lg font-bold text-slate-900">All Bookings</h2>
              <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5">{bookings.length} total records</p>
            </div>
            <div className="flex gap-2 flex-wrap">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-violet-500 bg-slate-50"
              >
                <option value="">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
                <option value="no_show">No Show</option>
              </select>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-violet-500 bg-slate-50"
              >
                <option value="">All Types</option>
                <option value="regular">Regular</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="p-10 text-center">
              <div className="inline-block w-8 h-8 border-2 border-violet-200 border-t-violet-600 rounded-full animate-spin"></div>
            </div>
          ) : bookings.length === 0 ? (
            <div className="p-10 sm:p-16 text-center">
              <div className="text-5xl mb-4">📋</div>
              <h3 className="font-bold text-base text-slate-700">No bookings found</h3>
              <p className="text-xs text-slate-400 mt-1">Try adjusting your filters or wait for new appointments.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                    <th className="px-4 sm:px-6 py-3 text-left font-semibold">Patient</th>
                    <th className="px-4 sm:px-6 py-3 text-left font-semibold">Doctor</th>
                    <th className="px-4 sm:px-6 py-3 text-left font-semibold">Date & Time</th>
                    <th className="px-4 sm:px-6 py-3 text-left font-semibold">Type</th>
                    <th className="px-4 sm:px-6 py-3 text-left font-semibold">Status</th>
                    <th className="px-4 sm:px-6 py-3 text-left font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {bookings.map((appt) => (
                    <tr key={appt.appt_id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-4 sm:px-6 py-3">
                        <p className="font-semibold text-slate-900 text-sm">{appt.patient?.name || 'N/A'}</p>
                        <p className="text-[10px] text-slate-400">{appt.patient?.phone || ''}</p>
                      </td>
                      <td className="px-4 sm:px-6 py-3">
                        <p className="font-medium text-slate-700">Dr. {appt.doctor?.name || 'N/A'}</p>
                        <p className="text-[10px] text-slate-400">{appt.doctor?.specialization || ''}</p>
                      </td>
                      <td className="px-4 sm:px-6 py-3 text-sm text-slate-600">
                        {new Date(appt.date_time).toLocaleDateString()}<br />
                        <span className="text-[10px] text-slate-400">{new Date(appt.date_time).toLocaleTimeString()}</span>
                      </td>
                      <td className="px-4 sm:px-6 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${
                          appt.type === 'urgent' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'
                        }`}>
                          {appt.type}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${statusColor[appt.status]}`}>
                          {appt.status}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-3">
                        {(appt.status === 'pending' || appt.status === 'confirmed') && (
                          <div className="flex gap-1.5 flex-wrap">
                            {appt.status === 'pending' && (
                              <button
                                onClick={() => handleStatusUpdate(appt.appt_id, 'confirmed')}
                                className="px-2 py-1 rounded text-[10px] sm:text-xs font-bold cursor-pointer border-none bg-teal-50 text-teal-600 hover:bg-teal-100 transition-colors"
                              >
                                Confirm
                              </button>
                            )}
                            <button
                              onClick={() => handleStatusUpdate(appt.appt_id, 'completed')}
                              className="px-2 py-1 rounded text-[10px] sm:text-xs font-bold cursor-pointer border-none bg-green-50 text-green-600 hover:bg-green-100 transition-colors"
                            >
                              Complete
                            </button>
                            <button
                              onClick={() => handleStatusUpdate(appt.appt_id, 'cancelled')}
                              className="px-2 py-1 rounded text-[10px] sm:text-xs font-bold cursor-pointer border-none bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                            >
                              Cancel
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
