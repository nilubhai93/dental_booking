import { useState, useEffect } from 'react';
import { useAuth } from '../../store/AuthContext';
import { pathologyService } from '../../services';

export default function PathCenterAdminDashboard() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reportModal, setReportModal] = useState(null);
  const [reportUrl, setReportUrl] = useState('');
  const [uploadLoading, setUploadLoading] = useState(false);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      const res = await pathologyService.getBookings();
      setBookings(res.data.bookings || []);
    } catch {
      // API may not be available
    } finally {
      setLoading(false);
    }
  };

  const handleUploadReport = async () => {
    if (!reportUrl.trim() || !reportModal) return;
    setUploadLoading(true);
    try {
      await pathologyService.uploadReport(reportModal, reportUrl);
      setBookings((prev) =>
        prev.map((b) => (b.booking_id === reportModal ? { ...b, status: 'completed', report_url: reportUrl } : b))
      );
      setReportModal(null);
      setReportUrl('');
    } catch (err) {
      alert(err.response?.data?.error || 'Upload failed');
    } finally {
      setUploadLoading(false);
    }
  };

  const statusColor = {
    pending: 'bg-amber-100 text-amber-700',
    confirmed: 'bg-teal-100 text-teal-700',
    sample_collected: 'bg-indigo-100 text-indigo-700',
    processing: 'bg-blue-100 text-blue-700',
    completed: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700',
  };

  const testCatalog = [
    { name: 'OPG X-Ray', turnaround: 'Same day', price: '₹800' },
    { name: 'CBCT Scan', turnaround: '24–48 hours', price: '₹3,500' },
    { name: 'Dental Biopsy', turnaround: '3–5 days', price: '₹2,000' },
    { name: 'Saliva Test', turnaround: '24–48 hours', price: '₹1,200' },
    { name: 'Blood Tests', turnaround: 'Same day', price: '₹500' },
    { name: 'Occlusal X-Ray', turnaround: 'Same day', price: '₹600' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-4 md:px-8 py-10">
        <div className="max-w-7xl mx-auto">
          <p className="text-cyan-200 text-sm font-medium mb-1">Path Center Admin</p>
          <h1 className="text-2xl md:text-3xl font-extrabold">{user?.name || 'Admin'} 🧬</h1>
          <p className="text-cyan-100 text-sm mt-1">Manage test bookings, catalogs, and diagnostic reports</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { label: 'Total Bookings', value: bookings.length, icon: '📊', color: 'text-cyan-600' },
            { label: 'Pending', value: bookings.filter((b) => b.status === 'pending').length, icon: '⏳', color: 'text-amber-600' },
            { label: 'Processing', value: bookings.filter((b) => b.status === 'processing').length, icon: '🔬', color: 'text-blue-600' },
            { label: 'Completed', value: bookings.filter((b) => b.status === 'completed').length, icon: '✅', color: 'text-green-600' },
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Bookings Table */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="px-6 py-5 border-b border-slate-100">
                <h2 className="text-lg font-bold text-slate-900">🧪 Test Bookings</h2>
              </div>

              {loading ? (
                <div className="p-10 text-center">
                  <div className="inline-block w-8 h-8 border-2 border-cyan-200 border-t-cyan-600 rounded-full animate-spin"></div>
                </div>
              ) : bookings.length === 0 ? (
                <div className="p-10 text-center">
                  <div className="text-4xl mb-3">📋</div>
                  <p className="text-slate-500 text-sm">No bookings yet</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                        <th className="px-6 py-3 text-left font-semibold">Test</th>
                        <th className="px-6 py-3 text-left font-semibold">Patient</th>
                        <th className="px-6 py-3 text-left font-semibold">Scheduled</th>
                        <th className="px-6 py-3 text-left font-semibold">Home</th>
                        <th className="px-6 py-3 text-left font-semibold">Status</th>
                        <th className="px-6 py-3 text-left font-semibold">Report</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {bookings.map((b) => (
                        <tr key={b.booking_id} className="hover:bg-slate-50 transition-colors">
                          <td className="px-6 py-4 font-medium text-slate-800">{b.test_name}</td>
                          <td className="px-6 py-4 text-slate-600">{b.patient?.name || '—'}</td>
                          <td className="px-6 py-4 text-slate-500 text-xs">{new Date(b.scheduled_at).toLocaleString()}</td>
                          <td className="px-6 py-4">
                            {b.home_collection ? (
                              <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-teal-100 text-teal-700">Yes</span>
                            ) : (
                              <span className="text-slate-400 text-xs">No</span>
                            )}
                          </td>
                          <td className="px-6 py-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${statusColor[b.status] || 'bg-slate-100 text-slate-600'}`}>
                              {b.status?.replace('_', ' ')}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            {b.report_url ? (
                              <a href={b.report_url} target="_blank" rel="noreferrer" className="text-teal-600 text-xs font-semibold hover:underline">View</a>
                            ) : (
                              <button
                                onClick={() => { setReportModal(b.booking_id); setReportUrl(''); }}
                                className="px-3 py-1 rounded-lg bg-cyan-50 text-cyan-600 text-xs font-semibold cursor-pointer border-none hover:bg-cyan-100 transition-colors"
                              >
                                Upload
                              </button>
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

          {/* Test Catalog Sidebar */}
          <div>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="px-6 py-5 border-b border-slate-100">
                <h2 className="text-lg font-bold text-slate-900">📋 Test Catalog</h2>
              </div>
              <div className="divide-y divide-slate-100">
                {testCatalog.map((t) => (
                  <div key={t.name} className="px-6 py-4">
                    <div className="flex items-center justify-between">
                      <p className="font-semibold text-slate-800 text-sm">{t.name}</p>
                      <span className="text-sm font-bold text-teal-600">{t.price}</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">Turnaround: {t.turnaround}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Upload Report Modal */}
      {reportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-bold text-slate-900 mb-4">📄 Upload Report</h3>
            <p className="text-sm text-slate-500 mb-4">Enter the URL of the uploaded diagnostic report (PDF, image, etc.)</p>
            <input
              type="url"
              value={reportUrl}
              onChange={(e) => setReportUrl(e.target.value)}
              placeholder="https://storage.example.com/report.pdf"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-500 mb-4"
            />
            <div className="flex gap-3 justify-end">
              <button onClick={() => setReportModal(null)} className="px-4 py-2 rounded-lg text-sm font-medium text-slate-600 cursor-pointer border border-slate-200 bg-transparent hover:bg-slate-50 transition-colors">
                Cancel
              </button>
              <button
                onClick={handleUploadReport}
                disabled={uploadLoading || !reportUrl.trim()}
                className="px-4 py-2 rounded-lg bg-cyan-600 text-white text-sm font-semibold cursor-pointer border-none shadow-sm hover:bg-cyan-700 disabled:opacity-50 transition-colors"
              >
                {uploadLoading ? 'Uploading...' : 'Upload & Notify Patient'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
