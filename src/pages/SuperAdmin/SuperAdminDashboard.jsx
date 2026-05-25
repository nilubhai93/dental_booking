import { useState } from 'react';
import { useAuth } from '../../store/AuthContext';

export default function SuperAdminDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  // Placeholder data — in production, fetched from admin API endpoints
  const platformStats = {
    totalUsers: 12450,
    totalClinics: 523,
    totalDoctors: 1287,
    totalAppointments: 54200,
    totalPathCenters: 89,
    totalOnlineSessions: 3120,
    revenue: '₹24.5L',
    avgRating: 4.6,
  };

  const recentUsers = [
    { id: 1, name: 'Priya Sharma', email: 'priya@mail.com', role: 'patient', date: '2026-05-24' },
    { id: 2, name: 'Dr. Rahul Gupta', email: 'rahul@clinic.com', role: 'doctor', date: '2026-05-23' },
    { id: 3, name: 'SmileCare Clinic', email: 'admin@smilecare.in', role: 'clinic_admin', date: '2026-05-23' },
    { id: 4, name: 'DentaLab Plus', email: 'info@dentalab.in', role: 'path_admin', date: '2026-05-22' },
    { id: 5, name: 'Ankit Patel', email: 'ankit@mail.com', role: 'patient', date: '2026-05-22' },
  ];

  const pendingVerifications = [
    { id: 101, name: 'Tooth Fairy Dental', type: 'clinic', location: 'Mumbai', submitted: '2026-05-20' },
    { id: 102, name: 'ClearPath Diagnostics', type: 'path_center', location: 'Delhi', submitted: '2026-05-21' },
    { id: 103, name: 'BrightSmile Clinic', type: 'clinic', location: 'Bangalore', submitted: '2026-05-22' },
  ];

  const tabs = [
    { key: 'overview', label: '📊 Overview' },
    { key: 'users', label: '👥 Users' },
    { key: 'verifications', label: '✅ Verifications' },
    { key: 'analytics', label: '📈 Analytics' },
  ];

  const roleColor = {
    patient: 'bg-teal-100 text-teal-700',
    doctor: 'bg-blue-100 text-blue-700',
    clinic_admin: 'bg-violet-100 text-violet-700',
    path_admin: 'bg-cyan-100 text-cyan-700',
    super_admin: 'bg-rose-100 text-rose-700',
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white px-4 md:px-8 py-10">
        <div className="max-w-7xl mx-auto">
          <p className="text-slate-400 text-sm font-medium mb-1">Super Admin</p>
          <h1 className="text-2xl md:text-3xl font-extrabold">{user?.name || 'Admin'} 👑</h1>
          <p className="text-slate-400 text-sm mt-1">Full platform access — clinics, users, analytics, and moderation</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        {/* Tab Navigation */}
        <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap cursor-pointer transition-all border-none ${
                activeTab === t.key
                  ? 'bg-slate-800 text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-100'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
              {[
                { label: 'Total Users', value: platformStats.totalUsers.toLocaleString(), icon: '👥', color: 'text-teal-600', bg: 'bg-teal-50' },
                { label: 'Clinics', value: platformStats.totalClinics, icon: '🏥', color: 'text-violet-600', bg: 'bg-violet-50' },
                { label: 'Doctors', value: platformStats.totalDoctors.toLocaleString(), icon: '🩺', color: 'text-blue-600', bg: 'bg-blue-50' },
                { label: 'Appointments', value: platformStats.totalAppointments.toLocaleString(), icon: '📅', color: 'text-amber-600', bg: 'bg-amber-50' },
                { label: 'Path Centers', value: platformStats.totalPathCenters, icon: '🧬', color: 'text-cyan-600', bg: 'bg-cyan-50' },
                { label: 'Online Sessions', value: platformStats.totalOnlineSessions.toLocaleString(), icon: '📹', color: 'text-indigo-600', bg: 'bg-indigo-50' },
                { label: 'Revenue', value: platformStats.revenue, icon: '💰', color: 'text-green-600', bg: 'bg-green-50' },
                { label: 'Avg Rating', value: platformStats.avgRating + '★', icon: '⭐', color: 'text-orange-600', bg: 'bg-orange-50' },
              ].map((s) => (
                <div key={s.label} className={`rounded-2xl p-5 shadow-sm border border-slate-100 ${s.bg}`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl">{s.icon}</span>
                    <span className={`text-xl font-extrabold ${s.color}`}>{s.value}</span>
                  </div>
                  <p className="text-xs text-slate-500 font-medium">{s.label}</p>
                </div>
              ))}
            </div>

            {/* Pending Verifications */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900">⏳ Pending Verifications</h2>
                <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-semibold">{pendingVerifications.length} pending</span>
              </div>
              <div className="divide-y divide-slate-100">
                {pendingVerifications.map((item) => (
                  <div key={item.id} className="px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                    <div>
                      <p className="font-semibold text-slate-800 text-sm">{item.name}</p>
                      <p className="text-xs text-slate-400">{item.type === 'clinic' ? '🏥 Clinic' : '🧬 Path Center'} · {item.location} · Submitted {item.submitted}</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-3 py-1.5 rounded-lg bg-green-50 text-green-600 text-xs font-semibold cursor-pointer border-none hover:bg-green-100 transition-colors">✓ Approve</button>
                      <button className="px-3 py-1.5 rounded-lg bg-red-50 text-red-500 text-xs font-semibold cursor-pointer border-none hover:bg-red-100 transition-colors">✕ Reject</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="px-6 py-5 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-900">👥 Recent Users</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                    <th className="px-6 py-3 text-left font-semibold">Name</th>
                    <th className="px-6 py-3 text-left font-semibold">Email</th>
                    <th className="px-6 py-3 text-left font-semibold">Role</th>
                    <th className="px-6 py-3 text-left font-semibold">Joined</th>
                    <th className="px-6 py-3 text-left font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentUsers.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-medium text-slate-800">{u.name}</td>
                      <td className="px-6 py-4 text-slate-500">{u.email}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${roleColor[u.role]}`}>
                          {u.role.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-500">{u.date}</td>
                      <td className="px-6 py-4">
                        <button className="px-3 py-1 rounded-lg bg-slate-100 text-slate-600 text-xs font-semibold cursor-pointer border-none hover:bg-slate-200 transition-colors">View</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Verifications Tab */}
        {activeTab === 'verifications' && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden p-10 text-center">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">Verification Management</h3>
            <p className="text-slate-500 text-sm">Review and approve clinic and pathology center registration requests.</p>
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden p-10 text-center">
            <div className="text-5xl mb-4">📈</div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">Analytics Dashboard</h3>
            <p className="text-slate-500 text-sm">Booking trends, revenue charts, user growth, and more — coming in Phase 7.</p>
          </div>
        )}
      </div>
    </div>
  );
}
