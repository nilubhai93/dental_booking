import { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { appointmentService, pathologyService, onlineVisitService } from '../../services';

export default function History() {
  const [historyTab, setHistoryTab] = useState('appointments'); // appointments | pathology | online

  const [appointments, setAppointments] = useState([]);
  const [pathBookings, setPathBookings] = useState([]);
  const [onlineSessions, setOnlineSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modals state
  const [editingAppt, setEditingAppt] = useState(null); // stores appointment object
  const [editApptDate, setEditApptDate] = useState('');
  const [editApptSymptom, setEditApptSymptom] = useState('');

  const [editingPath, setEditingPath] = useState(null); // stores pathology booking object
  const [editPathDate, setEditPathDate] = useState('');
  const [editPathHomeColl, setEditPathHomeColl] = useState(false);

  const [actionStatus, setActionStatus] = useState(null);

  const loadAllBookings = async () => {
    setLoading(true);
    try {
      const [apptRes, pathRes, onlineRes] = await Promise.allSettled([
        appointmentService.getAll(),
        pathologyService.getBookings(),
        onlineVisitService.getSessions(),
      ]);

      if (apptRes.status === 'fulfilled') setAppointments(apptRes.value.data.appointments || []);
      if (pathRes.status === 'fulfilled') setPathBookings(pathRes.value.data.bookings || []);
      if (onlineRes.status === 'fulfilled') setOnlineSessions(onlineRes.value.data.sessions || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAllBookings();
  }, []);

  const handleCancelAppt = async (apptId) => {
    if (!window.confirm('Are you sure you want to cancel this appointment?')) return;
    try {
      await appointmentService.update(apptId, { status: 'cancelled' });
      setActionStatus({ type: 'success', text: 'Appointment cancelled successfully.' });
      loadAllBookings();
    } catch (err) {
      setActionStatus({ type: 'error', text: err.response?.data?.error || 'Failed to cancel.' });
    }
  };

  const handleUpdateApptSubmit = async (e) => {
    e.preventDefault();
    if (!editingAppt) return;
    try {
      await appointmentService.update(editingAppt.appt_id, {
        date_time: editApptDate,
        symptom: editApptSymptom
      });
      setActionStatus({ type: 'success', text: 'Appointment rescheduled successfully!' });
      setEditingAppt(null);
      loadAllBookings();
    } catch (err) {
      setActionStatus({ type: 'error', text: err.response?.data?.error || 'Failed to update.' });
    }
  };

  const handleCancelPath = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this lab test?')) return;
    try {
      await pathologyService.updateBooking(bookingId, { status: 'cancelled' });
      setActionStatus({ type: 'success', text: 'Pathology test cancelled successfully.' });
      loadAllBookings();
    } catch (err) {
      setActionStatus({ type: 'error', text: err.response?.data?.error || 'Failed to cancel.' });
    }
  };

  const handleUpdatePathSubmit = async (e) => {
    e.preventDefault();
    if (!editingPath) return;
    try {
      await pathologyService.updateBooking(editingPath.booking_id, {
        scheduled_at: editPathDate,
        home_collection: editPathHomeColl
      });
      setActionStatus({ type: 'success', text: 'Diagnostic booking rescheduled successfully!' });
      setEditingPath(null);
      loadAllBookings();
    } catch (err) {
      setActionStatus({ type: 'error', text: err.response?.data?.error || 'Failed to update.' });
    }
  };

  const statusColor = {
    pending: 'bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400',
    confirmed: 'bg-teal-100 text-teal-700 dark:bg-teal-950/40 dark:text-teal-400',
    completed: 'bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-400',
    cancelled: 'bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-400',
    no_show: 'bg-slate-100 text-slate-600 dark:bg-slate-800/40 dark:text-slate-400',
    scheduled: 'bg-blue-100 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400',
    ongoing: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-400',
  };

  return (
    <Layout activeTabTitle="Medical History & Bookings">
      <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-6">
        <div className="border-b border-slate-100 dark:border-slate-800 pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="text-xl font-extrabold">Booked Appointments & Test Records</h2>
            <p className="text-sm text-slate-400 mt-1">Review active, completed, or cancelled requests. Reschedule or modify details below</p>
          </div>
          {/* Sub navigation tabs */}
          <div className="flex gap-1.5 bg-slate-100 dark:bg-slate-900 p-1 rounded-xl">
            <button
              onClick={() => setHistoryTab('appointments')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer border-none ${
                historyTab === 'appointments' ? 'bg-white dark:bg-slate-800 text-teal-600 dark:text-teal-400 shadow-sm' : 'text-slate-500'
              }`}
            >
              📅 Clinic Visits
            </button>
            <button
              onClick={() => setHistoryTab('pathology')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer border-none ${
                historyTab === 'pathology' ? 'bg-white dark:bg-slate-800 text-teal-600 dark:text-teal-400 shadow-sm' : 'text-slate-500'
              }`}
            >
              🧪 Lab Tests
            </button>
            <button
              onClick={() => setHistoryTab('online')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer border-none ${
                historyTab === 'online' ? 'bg-white dark:bg-slate-800 text-teal-600 dark:text-teal-400 shadow-sm' : 'text-slate-500'
              }`}
            >
              📹 Online Consults
            </button>
          </div>
        </div>

        {actionStatus && (
          <div className={`p-4 rounded-xl text-sm font-medium flex justify-between items-center ${actionStatus.type === 'success' ? 'bg-green-50 border border-green-200 text-green-700' : 'bg-red-50 border border-red-200 text-red-600'}`}>
            <span>{actionStatus.text}</span>
            <button onClick={() => setActionStatus(null)} className="font-extrabold cursor-pointer border-none bg-transparent hover:opacity-75">×</button>
          </div>
        )}

        {loading ? (
          <div className="p-20 text-center">
            <div className="inline-block w-10 h-10 border-3 border-teal-200 border-t-teal-600 rounded-full animate-spin"></div>
            <p className="text-slate-400 text-sm mt-3 font-medium">Fetching history...</p>
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800/80 shadow-sm overflow-hidden">
            
            {/* SUBTAB 1: CLINIC VISITS */}
            {historyTab === 'appointments' && (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-800/40 text-slate-500 font-bold border-b border-slate-100 dark:border-slate-800">
                      <th className="p-4">Doctor & Clinic</th>
                      <th className="p-4">Date & Time</th>
                      <th className="p-4">Type</th>
                      <th className="p-4">Symptom</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 dark:divide-slate-800/50">
                    {appointments.map((appt) => (
                      <tr key={appt.appt_id} className="hover:bg-slate-50/20">
                        <td className="p-4">
                          <p className="font-semibold text-slate-900 dark:text-slate-100">{appt.doctor?.name || 'Dentist'}</p>
                          <p className="text-xs text-slate-400">{appt.clinic?.name}</p>
                        </td>
                        <td className="p-4">{new Date(appt.date_time).toLocaleString()}</td>
                        <td className="p-4 capitalize">
                          {appt.type === 'urgent' ? (
                            <span className="px-2 py-0.5 rounded bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 text-[10px] font-bold">⚡ Urgent</span>
                          ) : (
                            <span className="px-2 py-0.5 rounded bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-[10px] font-bold">Regular</span>
                          )}
                        </td>
                        <td className="p-4 text-xs max-w-[200px] truncate italic">"{appt.symptom || 'N/A'}"</td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${statusColor[appt.status]}`}>
                            {appt.status}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          {(appt.status === 'confirmed' || appt.status === 'pending') && (
                            <div className="flex justify-end gap-2">
                              <button
                                onClick={() => {
                                  setEditingAppt(appt);
                                  setEditApptDate(appt.date_time.slice(0, 16));
                                  setEditApptSymptom(appt.symptom || '');
                                }}
                                className="px-2.5 py-1 rounded bg-teal-50 hover:bg-teal-100 dark:bg-teal-950/40 dark:hover:bg-teal-900/60 text-teal-600 dark:text-teal-400 text-xs font-bold cursor-pointer border-none transition-colors"
                              >
                                Edit / Reschedule
                              </button>
                              <button
                                onClick={() => handleCancelAppt(appt.appt_id)}
                                className="px-2.5 py-1 rounded bg-red-50 hover:bg-red-100 dark:bg-red-950/40 dark:hover:bg-red-900/60 text-red-600 dark:text-red-400 text-xs font-bold cursor-pointer border-none transition-colors"
                              >
                                Cancel
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                    {appointments.length === 0 && (
                      <tr>
                        <td colSpan="6" className="p-10 text-center text-slate-400">No clinic visit bookings found.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}

            {/* SUBTAB 2: LAB TESTS */}
            {historyTab === 'pathology' && (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-800/40 text-slate-500 font-bold border-b border-slate-100 dark:border-slate-800">
                      <th className="p-4">Diagnostic Center</th>
                      <th className="p-4">Test Name</th>
                      <th className="p-4">Schedule Date</th>
                      <th className="p-4">Sample Collection</th>
                      <th className="p-4">Lab Report</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 dark:divide-slate-800/50">
                    {pathBookings.map((b) => (
                      <tr key={b.booking_id} className="hover:bg-slate-50/20">
                        <td className="p-4">
                          <p className="font-semibold text-slate-900 dark:text-slate-100">{b.center?.name}</p>
                          <p className="text-xs text-slate-400">{b.center?.address}</p>
                        </td>
                        <td className="p-4 font-bold text-slate-700 dark:text-slate-300">{b.test_name}</td>
                        <td className="p-4">{new Date(b.scheduled_at).toLocaleString()}</td>
                        <td className="p-4">
                          {b.home_collection ? (
                            <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 text-[10px] font-bold">🏠 Home Visit</span>
                          ) : (
                            <span className="px-2 py-0.5 rounded bg-slate-50 dark:bg-slate-800 text-slate-500 text-[10px] font-bold">Walk-in</span>
                          )}
                        </td>
                        <td className="p-4">
                          {b.report_url ? (
                            <a
                              href={b.report_url}
                              target="_blank"
                              rel="noreferrer"
                              className="text-teal-600 dark:text-teal-400 font-extrabold hover:underline"
                            >
                              📄 Download Report
                            </a>
                          ) : (
                            <span className="text-slate-400 italic text-xs">Waiting for Lab</span>
                          )}
                        </td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${statusColor[b.status] || 'bg-slate-100'}`}>
                            {b.status?.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          {(b.status === 'confirmed' || b.status === 'pending') && (
                            <div className="flex justify-end gap-2">
                              <button
                                onClick={() => {
                                  setEditingPath(b);
                                  setEditPathDate(b.scheduled_at.slice(0, 16));
                                  setEditPathHomeColl(b.home_collection);
                                }}
                                className="px-2.5 py-1 rounded bg-teal-50 hover:bg-teal-100 dark:bg-teal-950/40 dark:hover:bg-teal-900/60 text-teal-600 dark:text-teal-400 text-xs font-bold cursor-pointer border-none transition-colors"
                              >
                                Edit Schedule
                              </button>
                              <button
                                onClick={() => handleCancelPath(b.booking_id)}
                                className="px-2.5 py-1 rounded bg-red-50 hover:bg-red-100 dark:bg-red-950/40 dark:hover:bg-red-900/60 text-red-600 dark:text-red-400 text-xs font-bold cursor-pointer border-none transition-colors"
                              >
                                Cancel
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                    {pathBookings.length === 0 && (
                      <tr>
                        <td colSpan="7" className="p-10 text-center text-slate-400">No laboratory test bookings found.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}

            {/* SUBTAB 3: ONLINE CONSULTS */}
            {historyTab === 'online' && (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-800/40 text-slate-500 font-bold border-b border-slate-100 dark:border-slate-800">
                      <th className="p-4">Doctor</th>
                      <th className="p-4">Scheduled Date</th>
                      <th className="p-4">Session Room Link</th>
                      <th className="p-4">E-Prescription</th>
                      <th className="p-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 dark:divide-slate-800/50">
                    {onlineSessions.map((session) => (
                      <tr key={session.session_id} className="hover:bg-slate-50/20">
                        <td className="p-4 font-semibold text-slate-800 dark:text-slate-100">{session.doctor?.name}</td>
                        <td className="p-4">{new Date(session.scheduled_at).toLocaleString()}</td>
                        <td className="p-4">
                          {session.status === 'scheduled' || session.status === 'ongoing' ? (
                            <span className="text-teal-600 dark:text-teal-400 font-extrabold cursor-pointer hover:underline">
                              📹 Join Room ({session.video_token?.slice(0, 8)}...)
                            </span>
                          ) : (
                            <span className="text-slate-400">Expired</span>
                          )}
                        </td>
                        <td className="p-4">
                          {session.prescription ? (
                            <div className="bg-slate-50 dark:bg-slate-800 p-2.5 rounded-xl border border-slate-100 dark:border-slate-850 font-semibold max-w-[200px] overflow-hidden truncate">
                              {session.prescription}
                            </div>
                          ) : (
                            <span className="text-slate-400 italic">No prescription submitted</span>
                          )}
                        </td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded-full font-semibold capitalize ${statusColor[session.status]}`}>
                            {session.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {onlineSessions.length === 0 && (
                      <tr>
                        <td colSpan="5" className="p-10 text-center text-slate-400">No online consultation sessions.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>

      {/* MODAL 1: EDIT APPOINTMENT */}
      {editingAppt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800/80 p-6 space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-50 dark:border-slate-800/60">
              <h3 className="font-bold text-base">Edit / Reschedule Appointment</h3>
              <button onClick={() => setEditingAppt(null)} className="text-slate-400 hover:text-slate-600 border-none bg-transparent cursor-pointer font-extrabold text-lg">×</button>
            </div>
            <form onSubmit={handleUpdateApptSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">New Date & Time</label>
                <input
                  type="datetime-local"
                  value={editApptDate}
                  onChange={(e) => setEditApptDate(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Notes / Symptoms</label>
                <textarea
                  rows="3"
                  value={editApptSymptom}
                  onChange={(e) => setEditApptSymptom(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                ></textarea>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingAppt(null)}
                  className="flex-1 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-sm cursor-pointer border-none"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm cursor-pointer border-none"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: EDIT PATHOLOGY BOOKING */}
      {editingPath && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800/80 p-6 space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-50 dark:border-slate-800/60">
              <h3 className="font-bold text-base">Edit Pathology Appointment</h3>
              <button onClick={() => setEditingPath(null)} className="text-slate-400 hover:text-slate-600 border-none bg-transparent cursor-pointer font-extrabold text-lg">×</button>
            </div>
            <form onSubmit={handleUpdatePathSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">New Schedule Date</label>
                <input
                  type="datetime-local"
                  value={editPathDate}
                  onChange={(e) => setEditPathDate(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="editHomeColl"
                  checked={editPathHomeColl}
                  onChange={(e) => setEditPathHomeColl(e.target.checked)}
                  className="w-4 h-4 text-teal-600 focus:ring-teal-500 border-slate-300 rounded"
                />
                <label htmlFor="editHomeColl" className="text-xs font-bold text-slate-600 dark:text-slate-300 cursor-pointer">
                  Request Home Collection
                </label>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingPath(null)}
                  className="flex-1 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-sm cursor-pointer border-none"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm cursor-pointer border-none"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
}
