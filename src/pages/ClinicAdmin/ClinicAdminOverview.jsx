import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../store/AuthContext';
import Layout from '../../components/Layout';
import { clinicAdminService } from '../../services';

export default function ClinicAdminOverview() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const clinicId = 1; // TODO: derive from user context

  const [clinic, setClinic] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [rates, setRates] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAll();
  }, []);

  const loadAll = async () => {
    setLoading(true);
    try {
      const [clinicRes, doctorsRes, ratesRes, bookingsRes] = await Promise.allSettled([
        clinicAdminService.getProfile(clinicId),
        clinicAdminService.getDoctors(clinicId),
        clinicAdminService.getRates(clinicId),
        clinicAdminService.getBookings(clinicId),
      ]);
      if (clinicRes.status === 'fulfilled') setClinic(clinicRes.value.data.clinic);
      if (doctorsRes.status === 'fulfilled') setDoctors(doctorsRes.value.data.doctors || []);
      if (ratesRes.status === 'fulfilled') setRates(ratesRes.value.data.rates || []);
      if (bookingsRes.status === 'fulfilled') setBookings(bookingsRes.value.data.appointments || []);
    } catch (e) {
      console.error('Error loading overview', e);
    } finally {
      setLoading(false);
    }
  };

  const pending = bookings.filter((b) => b.status === 'pending').length;
  const confirmed = bookings.filter((b) => b.status === 'confirmed').length;
  const completed = bookings.filter((b) => b.status === 'completed').length;
  const todayCount = bookings.filter((b) => {
    const d = new Date(b.date_time);
    const now = new Date();
    return d.toDateString() === now.toDateString();
  }).length;

  const statusColor = {
    pending: 'bg-amber-100 text-amber-700',
    confirmed: 'bg-teal-100 text-teal-700',
    completed: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700',
    no_show: 'bg-slate-100 text-slate-600',
  };

  return (
    <Layout>
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-600 text-white px-4 py-6 sm:px-6 sm:py-8 md:px-10 md:py-10">
        <p className="text-violet-200 text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-1">Clinic Admin</p>
        <h1 className="text-lg sm:text-2xl md:text-3xl font-extrabold leading-tight">
          {clinic?.name || user?.name || 'Clinic Dashboard'} 🏥
        </h1>
        <p className="text-violet-100 text-xs sm:text-sm mt-1 truncate">
          Manage your clinic profile, rate charts, doctors & bookings
        </p>
      </div>

      <div className="p-3 sm:p-5 md:p-8 max-w-7xl mx-auto space-y-4 sm:space-y-6 md:space-y-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4">
          {[
            { label: 'Active Doctors', value: doctors.length, icon: '👨‍⚕️', color: 'text-violet-600' },
            { label: 'Treatments', value: rates.length, icon: '💊', color: 'text-blue-600' },
            { label: 'Today\'s Appts', value: todayCount, icon: '📅', color: 'text-teal-600' },
            { label: 'Total Bookings', value: bookings.length, icon: '📊', color: 'text-indigo-600' },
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

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4">
          <button onClick={() => navigate('/clinic-admin/clinic-profile')} className="group bg-white dark:bg-slate-900 rounded-xl sm:rounded-2xl p-3 sm:p-5 shadow-sm border border-slate-100 dark:border-slate-800/80 hover:shadow-md hover:-translate-y-0.5 transition-all text-center cursor-pointer">
            <div className="text-2xl sm:text-3xl mb-1.5 sm:mb-2">🏥</div>
            <h3 className="font-bold text-xs sm:text-sm text-slate-800 group-hover:text-violet-600 transition-colors">Clinic Profile</h3>
            <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5 sm:mt-1 leading-tight">Update info & settings</p>
          </button>
          <button onClick={() => navigate('/clinic-admin/rate-charts')} className="group bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl sm:rounded-2xl p-3 sm:p-5 shadow-sm text-white hover:shadow-md hover:-translate-y-0.5 transition-all text-center cursor-pointer">
            <div className="text-2xl sm:text-3xl mb-1.5 sm:mb-2">📋</div>
            <h3 className="font-bold text-xs sm:text-sm">Rate Charts</h3>
            <p className="text-[10px] sm:text-xs text-white/80 mt-0.5 sm:mt-1 leading-tight">Push live pricing</p>
          </button>
          <button onClick={() => navigate('/clinic-admin/doctors')} className="group bg-white dark:bg-slate-900 rounded-xl sm:rounded-2xl p-3 sm:p-5 shadow-sm border border-slate-100 dark:border-slate-800/80 hover:shadow-md hover:-translate-y-0.5 transition-all text-center cursor-pointer">
            <div className="text-2xl sm:text-3xl mb-1.5 sm:mb-2">👨‍⚕️</div>
            <h3 className="font-bold text-xs sm:text-sm text-slate-800 group-hover:text-violet-600 transition-colors">Doctors</h3>
            <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5 sm:mt-1 leading-tight">Manage schedules</p>
          </button>
          <button onClick={() => navigate('/clinic-admin/bookings')} className="group bg-white dark:bg-slate-900 rounded-xl sm:rounded-2xl p-3 sm:p-5 shadow-sm border border-slate-100 dark:border-slate-800/80 hover:shadow-md hover:-translate-y-0.5 transition-all text-center cursor-pointer">
            <div className="text-2xl sm:text-3xl mb-1.5 sm:mb-2">📊</div>
            <h3 className="font-bold text-xs sm:text-sm text-slate-800 group-hover:text-violet-600 transition-colors">Bookings</h3>
            <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5 sm:mt-1 leading-tight">View reports</p>
          </button>
        </div>

        {/* Booking Status Breakdown + Recent Bookings */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {/* Booking Status Breakdown */}
          <div className="bg-white dark:bg-slate-900 rounded-xl sm:rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800/80 overflow-hidden">
            <div className="px-4 py-3 sm:px-6 sm:py-5 border-b border-slate-50 dark:border-slate-800/60">
              <h2 className="text-sm sm:text-lg font-bold text-slate-900 dark:text-slate-100">Booking Status</h2>
            </div>
            <div className="p-4 sm:p-6 space-y-3">
              {[
                { label: 'Pending', value: pending, color: 'bg-amber-500', total: bookings.length },
                { label: 'Confirmed', value: confirmed, color: 'bg-teal-500', total: bookings.length },
                { label: 'Completed', value: completed, color: 'bg-green-500', total: bookings.length },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-semibold text-slate-600">{item.label}</span>
                    <span className="text-xs font-bold text-slate-800">{item.value}</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${item.color} rounded-full transition-all duration-500`}
                      style={{ width: item.total > 0 ? `${(item.value / item.total) * 100}%` : '0%' }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Bookings */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-xl sm:rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800/80 overflow-hidden">
            <div className="px-4 py-3 sm:px-6 sm:py-5 border-b border-slate-50 dark:border-slate-800/60 flex items-center justify-between">
              <h2 className="text-sm sm:text-lg font-bold text-slate-900 dark:text-slate-100">Recent Bookings</h2>
              <button onClick={() => navigate('/clinic-admin/bookings')} className="text-[10px] sm:text-xs font-semibold text-violet-600 hover:underline cursor-pointer bg-transparent border-none">
                View All →
              </button>
            </div>
            {loading ? (
              <div className="p-8 sm:p-10 text-center">
                <div className="inline-block w-7 h-7 sm:w-8 sm:h-8 border-2 border-violet-200 border-t-violet-600 rounded-full animate-spin"></div>
              </div>
            ) : bookings.length === 0 ? (
              <div className="p-8 sm:p-10 text-center">
                <div className="text-3xl sm:text-4xl mb-2 sm:mb-3">📋</div>
                <p className="text-slate-400 text-xs sm:text-sm">No bookings yet</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-50 dark:divide-slate-800/50">
                {bookings.slice(0, 6).map((appt) => (
                  <div key={appt.appt_id} className="px-4 py-3 sm:px-6 sm:py-4 flex items-center justify-between gap-2 hover:bg-slate-50/50 transition-colors">
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-slate-800 text-xs sm:text-sm truncate">
                        {appt.patient?.name || 'Patient'} → Dr. {appt.doctor?.name || 'Doctor'}
                      </p>
                      <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5 truncate">
                        {new Date(appt.date_time).toLocaleString()}
                        {appt.type === 'urgent' && ' ⚡ Urgent'}
                      </p>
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
      </div>
    </Layout>
  );
}
