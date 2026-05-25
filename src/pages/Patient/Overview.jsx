import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../store/AuthContext';
import Layout from '../../components/Layout';
import { appointmentService, pathologyService, onlineVisitService } from '../../services';

export default function Overview() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [appointments, setAppointments] = useState([]);
  const [pathBookings, setPathBookings] = useState([]);
  const [onlineSessions, setOnlineSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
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
      console.error('Error loading overview data', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const upcoming = appointments.filter((a) => a.status === 'confirmed' || a.status === 'pending');
  const pastCount = appointments.filter((a) => a.status === 'completed').length;

  const statusColor = {
    pending: 'bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400',
    confirmed: 'bg-teal-100 text-teal-700 dark:bg-teal-950/40 dark:text-teal-400',
    completed: 'bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-400',
    cancelled: 'bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-400',
    no_show: 'bg-slate-100 text-slate-600 dark:bg-slate-800/40 dark:text-slate-400',
  };

  return (
    <Layout activeTabTitle="Overview">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-teal-600 via-teal-500 to-emerald-500 text-white px-4 py-6 sm:px-6 sm:py-8 md:px-10 md:py-10">
        <p className="text-teal-200 text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-1">Patient Portal</p>
        <h1 className="text-lg sm:text-2xl md:text-3xl font-extrabold leading-tight">Welcome, {user?.name || 'Patient'} 👋</h1>
        <p className="text-teal-100 text-xs sm:text-sm mt-1 truncate">{user?.email}{user?.phone ? ` · ${user.phone}` : ''}</p>
      </div>

      <div className="p-3 sm:p-5 md:p-8 max-w-7xl mx-auto space-y-4 sm:space-y-6 md:space-y-8">
        {/* Quick Action Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4">
          <button onClick={() => navigate('/patient/appointments')} className="group bg-white dark:bg-slate-900 rounded-xl sm:rounded-2xl p-3 sm:p-5 shadow-sm border border-slate-100 dark:border-slate-800/80 hover:shadow-md hover:-translate-y-0.5 transition-all text-center cursor-pointer">
            <div className="text-2xl sm:text-3xl mb-1.5 sm:mb-2">🔍</div>
            <h3 className="font-bold text-xs sm:text-sm text-slate-800 dark:text-slate-100 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">Find Clinics</h3>
            <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5 sm:mt-1 leading-tight">Book regular appointments</p>
          </button>
          <button onClick={() => navigate('/patient/book-urgent')} className="group bg-gradient-to-br from-red-500 to-orange-500 rounded-xl sm:rounded-2xl p-3 sm:p-5 shadow-sm text-white hover:shadow-md hover:-translate-y-0.5 transition-all text-center cursor-pointer">
            <div className="text-2xl sm:text-3xl mb-1.5 sm:mb-2 animate-pulse">🚨</div>
            <h3 className="font-bold text-xs sm:text-sm">Urgent Booking</h3>
            <p className="text-[10px] sm:text-xs text-white/80 mt-0.5 sm:mt-1 leading-tight">Match nearest clinic 1-3 hrs</p>
          </button>
          <button onClick={() => navigate('/patient/booked-pathology')} className="group bg-white dark:bg-slate-900 rounded-xl sm:rounded-2xl p-3 sm:p-5 shadow-sm border border-slate-100 dark:border-slate-800/80 hover:shadow-md hover:-translate-y-0.5 transition-all text-center cursor-pointer">
            <div className="text-2xl sm:text-3xl mb-1.5 sm:mb-2">🧪</div>
            <h3 className="font-bold text-xs sm:text-sm text-slate-800 dark:text-slate-100 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">Lab Tests</h3>
            <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5 sm:mt-1 leading-tight">OPG, X-Rays, CBCT scans</p>
          </button>
          <button onClick={() => navigate('/patient/online-visit')} className="group bg-white dark:bg-slate-900 rounded-xl sm:rounded-2xl p-3 sm:p-5 shadow-sm border border-slate-100 dark:border-slate-800/80 hover:shadow-md hover:-translate-y-0.5 transition-all text-center cursor-pointer">
            <div className="text-2xl sm:text-3xl mb-1.5 sm:mb-2">📹</div>
            <h3 className="font-bold text-xs sm:text-sm text-slate-800 dark:text-slate-100 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">Online Consult</h3>
            <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5 sm:mt-1 leading-tight">Video chat with dentists</p>
          </button>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4">
          {[
            { label: 'Upcoming Appts', value: upcoming.length, icon: '📅', color: 'text-teal-600 dark:text-teal-400' },
            { label: 'Completed Appts', value: pastCount, icon: '✅', color: 'text-green-600 dark:text-green-400' },
            { label: 'Diagnostic Tests', value: pathBookings.length, icon: '🧬', color: 'text-blue-600 dark:text-blue-400' },
            { label: 'Online Consults', value: onlineSessions.length, icon: '📹', color: 'text-indigo-600 dark:text-indigo-400' },
          ].map((s) => (
            <div key={s.label} className="bg-white dark:bg-slate-900 rounded-xl sm:rounded-2xl p-3 sm:p-5 shadow-sm border border-slate-100 dark:border-slate-800/80">
              <div className="flex items-center justify-between mb-1 sm:mb-2">
                <span className="text-lg sm:text-2xl">{s.icon}</span>
                <span className={`text-lg sm:text-2xl font-extrabold ${s.color}`}>{s.value}</span>
              </div>
              <p className="text-[10px] sm:text-xs text-slate-400 font-semibold">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Main overview rows */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-slate-900 rounded-xl sm:rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800/80 overflow-hidden">
              <div className="px-4 py-3 sm:px-6 sm:py-5 border-b border-slate-50 dark:border-slate-800/60 flex items-center justify-between">
                <h2 className="text-sm sm:text-lg font-bold text-slate-900 dark:text-slate-100">Upcoming Appointments</h2>
                <span className="text-[10px] sm:text-xs font-semibold text-slate-400">{upcoming.length} active</span>
              </div>
              {loading ? (
                <div className="p-8 sm:p-10 text-center">
                  <div className="inline-block w-7 h-7 sm:w-8 sm:h-8 border-2 border-teal-200 border-t-teal-600 rounded-full animate-spin"></div>
                </div>
              ) : upcoming.length === 0 ? (
                <div className="p-8 sm:p-10 text-center">
                  <div className="text-3xl sm:text-4xl mb-2 sm:mb-3">📋</div>
                  <p className="text-slate-400 text-xs sm:text-sm">No upcoming appointments</p>
                  <button onClick={() => navigate('/patient/appointments')} className="mt-2 sm:mt-3 inline-block text-teal-600 dark:text-teal-400 font-semibold text-xs sm:text-sm hover:underline cursor-pointer bg-transparent border-none">Book one now →</button>
                </div>
              ) : (
                <div className="divide-y divide-slate-50 dark:divide-slate-800/50">
                  {upcoming.map((appt) => (
                    <div key={appt.appt_id} className="px-4 py-3 sm:px-6 sm:py-4 flex items-center justify-between hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors gap-2">
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-slate-800 dark:text-slate-100 text-xs sm:text-sm truncate">{appt.doctor?.name || 'Dentist'}</p>
                        <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5 truncate">{appt.clinic?.name} · {new Date(appt.date_time).toLocaleString()}</p>
                        {appt.type === 'urgent' && <span className="inline-block mt-1 px-1.5 sm:px-2 py-0.5 rounded bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 text-[9px] sm:text-[10px] font-bold">⚡ Urgent</span>}
                      </div>
                      <span className={`px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-semibold capitalize shrink-0 ${statusColor[appt.status]}`}>
                        {appt.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div>
            <div className="bg-white dark:bg-slate-900 rounded-xl sm:rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800/80 overflow-hidden">
              <div className="px-4 py-3 sm:px-6 sm:py-5 border-b border-slate-50 dark:border-slate-800/60">
                <h2 className="text-sm sm:text-lg font-bold text-slate-900 dark:text-slate-100">🧪 Lab Test Bookings</h2>
              </div>
              {pathBookings.length === 0 ? (
                <div className="p-6 sm:p-8 text-center">
                  <p className="text-slate-400 text-xs sm:text-sm">No lab tests booked</p>
                  <button onClick={() => navigate('/patient/booked-pathology')} className="mt-2 inline-block text-teal-600 dark:text-teal-400 font-semibold text-xs sm:text-sm hover:underline cursor-pointer bg-transparent border-none">Book a test →</button>
                </div>
              ) : (
                <div className="divide-y divide-slate-50 dark:divide-slate-800/50">
                  {pathBookings.slice(0, 5).map((b) => (
                    <div key={b.booking_id} className="px-4 py-3 sm:px-6 sm:py-4">
                      <p className="font-semibold text-slate-800 dark:text-slate-100 text-xs sm:text-sm">{b.test_name}</p>
                      <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5">{b.center?.name} · {new Date(b.scheduled_at).toLocaleDateString()}</p>
                      <span className={`inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-semibold capitalize ${statusColor[b.status] || 'bg-slate-100'}`}>
                        {b.status?.replace('_', ' ')}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
