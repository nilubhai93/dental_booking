import { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { pathologyService } from '../../services';

export default function BookLabTests() {
  const [showBookingForm, setShowBookingForm] = useState(false);

  // Booking scheduler states
  const [pathCenters, setPathCenters] = useState([]);
  const [selectedCenterId, setSelectedCenterId] = useState('');
  const [pathTestName, setPathTestName] = useState('Dental X-Ray');
  const [pathScheduledAt, setPathScheduledAt] = useState('');
  const [pathHomeCollection, setPathHomeCollection] = useState(false);
  const [bookingStatusMsg, setBookingStatusMsg] = useState(null);

  // List states
  const [labBookings, setLabBookings] = useState([]);
  const [loadingList, setLoadingList] = useState(true);

  // Rescheduling modal states
  const [editingPath, setEditingPath] = useState(null);
  const [editPathDate, setEditPathDate] = useState('');
  const [editPathHomeColl, setEditPathHomeColl] = useState(false);

  const fetchLabBookings = async () => {
    setLoadingList(true);
    try {
      const res = await pathologyService.getBookings();
      setLabBookings(res.data.bookings || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingList(false);
    }
  };

  const fetchPathCenters = async () => {
    try {
      const res = await pathologyService.getCenters();
      setPathCenters(res.data.centers || []);
      if (res.data.centers?.length > 0) {
        setSelectedCenterId(res.data.centers[0].center_id);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchLabBookings();
    fetchPathCenters();
  }, []);

  const handlePathBook = async (e) => {
    e.preventDefault();
    if (!selectedCenterId || !pathScheduledAt || !pathTestName) {
      setBookingStatusMsg({ type: 'error', text: 'Please fill in all booking fields.' });
      return;
    }

    try {
      await pathologyService.bookTest({
        center_id: parseInt(selectedCenterId),
        test_name: pathTestName,
        scheduled_at: pathScheduledAt,
        home_collection: pathHomeCollection
      });
      setBookingStatusMsg({ type: 'success', text: 'Lab test booked successfully!' });
      setPathScheduledAt('');
      setPathHomeCollection(false);
      setShowBookingForm(false);
      fetchLabBookings();
    } catch (err) {
      setBookingStatusMsg({ type: 'error', text: err.response?.data?.error || 'Failed to book lab test.' });
    }
  };

  const handleCancelPath = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this lab test?')) return;
    try {
      await pathologyService.updateBooking(bookingId, { status: 'cancelled' });
      setBookingStatusMsg({ type: 'success', text: 'Pathology test cancelled successfully.' });
      fetchLabBookings();
    } catch (err) {
      setBookingStatusMsg({ type: 'error', text: err.response?.data?.error || 'Failed to cancel.' });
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
      setBookingStatusMsg({ type: 'success', text: 'Diagnostic booking rescheduled successfully!' });
      setEditingPath(null);
      fetchLabBookings();
    } catch (err) {
      setBookingStatusMsg({ type: 'error', text: err.response?.data?.error || 'Failed to update.' });
    }
  };

  const statusColor = {
    pending: 'bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400',
    confirmed: 'bg-teal-100 text-teal-700 dark:bg-teal-950/40 dark:text-teal-400',
    completed: 'bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-400',
    cancelled: 'bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-400',
  };

  return (
    <Layout activeTabTitle="Booked Lab Tests">
      <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-6">

        {/* Header Block */}
        <div className="border-b border-slate-100 dark:border-slate-800 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
              {showBookingForm ? 'Book a Lab Test' : 'My Booked Lab Tests'}
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              {showBookingForm
                ? 'Schedule dental diagnostics (OPG, scans, X-Rays) at certified laboratories'
                : 'Track, reschedule, or review diagnostic tests and laboratory reports'}
            </p>
          </div>
          <button
            onClick={() => {
              setShowBookingForm(!showBookingForm);
              setBookingStatusMsg(null);
            }}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs shadow-md transition-all cursor-pointer border-none ${showBookingForm
                ? 'bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                : 'bg-teal-600 hover:bg-teal-700 text-white'
              }`}
          >
            {showBookingForm ? '← View Booked List' : '➕ Book Lab Test'}
          </button>
        </div>

        {bookingStatusMsg && (
          <div className={`p-4 rounded-xl text-sm font-medium flex justify-between items-center ${bookingStatusMsg.type === 'success' ? 'bg-green-50 border border-green-200 text-green-700' : 'bg-red-50 border border-red-200 text-red-600'
            }`}>
            <span>{bookingStatusMsg.text}</span>
            <button onClick={() => setBookingStatusMsg(null)} className="font-extrabold cursor-pointer border-none bg-transparent hover:opacity-75">×</button>
          </div>
        )}

        {/* VIEW 1: BOOKED LAB TESTS LIST (Default) */}
        {!showBookingForm && (
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800/80 shadow-sm overflow-hidden">
            {loadingList ? (
              <div className="p-20 text-center">
                <div className="inline-block w-8 h-8 border-2 border-teal-200 border-t-teal-600 rounded-full animate-spin"></div>
                <p className="text-xs text-slate-400 mt-2 font-medium">Fetching laboratory records...</p>
              </div>
            ) : labBookings.length === 0 ? (
              <div className="p-20 text-center">
                <div className="text-5xl mb-4">🧪</div>
                <h3 className="font-bold text-base text-slate-700 dark:text-slate-350">No laboratory test bookings found</h3>
                <p className="text-xs text-slate-400 mt-1">If your dentist recommended OPG, scans, or biopsy, schedule them here.</p>
                <button
                  onClick={() => setShowBookingForm(true)}
                  className="mt-4 px-4 py-2.5 rounded-xl bg-teal-600 text-white font-bold text-xs hover:bg-teal-700 cursor-pointer border-none"
                >
                  Schedule Lab Test
                </button>
              </div>
            ) : (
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
                    {labBookings.map((b) => (
                      <tr key={b.booking_id} className="hover:bg-slate-50/20">
                        <td className="p-4">
                          <p className="font-semibold text-slate-900 dark:text-slate-100">{b.center?.name}</p>
                          <p className="text-xs text-slate-400">{b.center?.address}</p>
                        </td>
                        <td className="p-4 font-bold text-slate-700 dark:text-slate-350">{b.test_name}</td>
                        <td className="p-4">{new Date(b.scheduled_at).toLocaleString()}</td>
                        <td className="p-4">
                          {b.home_collection ? (
                            <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 text-[10px] font-bold">🏠 Home Visit</span>
                          ) : (
                            <span className="px-2 py-0.5 rounded bg-slate-50 dark:bg-slate-800 text-slate-505 text-[10px] font-bold">Walk-in</span>
                          )}
                        </td>
                        <td className="p-4">
                          {b.report_url ? (
                            <a
                              href={b.report_url}
                              target="_blank"
                              rel="noreferrer"
                              className="text-teal-650 dark:text-teal-400 font-extrabold hover:underline"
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
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* VIEW 2: SCHEDULING FORM */}
        {showBookingForm && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              <h3 className="font-bold text-sm text-slate-400 uppercase tracking-wider mb-2">Available Pathology Labs</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {pathCenters.map((center) => (
                  <div
                    key={center.center_id}
                    onClick={() => setSelectedCenterId(center.center_id)}
                    className={`bg-white dark:bg-slate-900 p-5 rounded-2xl shadow-sm border cursor-pointer hover:shadow-md transition-all ${selectedCenterId === center.center_id
                        ? 'border-teal-500 ring-2 ring-teal-500/20'
                        : 'border-slate-100 dark:border-slate-800/80'
                      }`}
                  >
                    <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 text-[10px] font-bold uppercase tracking-wider">Certified Lab</span>
                    <h4 className="font-bold text-base mt-2">{center.name}</h4>
                    <p className="text-xs text-slate-400 mt-1">📍 {center.address}</p>
                    <p className="text-xs text-slate-400">📞 {center.phone}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-bold text-sm text-slate-400 uppercase tracking-wider mb-2">Schedule Test Booking</h3>
              <form onSubmit={handlePathBook} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800/80 p-6 space-y-4 shadow-sm">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Select Dental Test</label>
                  <select
                    value={pathTestName}
                    onChange={(e) => setPathTestName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm font-semibold"
                  >
                    <option value="Dental X-Ray">Dental X-Ray (Single Tooth)</option>
                    <option value="Panoramic OPG">Panoramic OPG (Full Mouth)</option>
                    <option value="CBCT Scan">CBCT 3D Scan</option>
                    <option value="Dental Biopsy">Dental Histopathology / Biopsy</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Appointment Date & Time</label>
                  <input
                    type="datetime-local"
                    value={pathScheduledAt}
                    onChange={(e) => setPathScheduledAt(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                  />
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <input
                    type="checkbox"
                    id="homeCollection"
                    checked={pathHomeCollection}
                    onChange={(e) => setPathHomeCollection(e.target.checked)}
                    className="w-4 h-4 text-teal-600 focus:ring-teal-500 border-slate-300 rounded"
                  />
                  <label htmlFor="homeCollection" className="text-xs font-bold text-slate-650 dark:text-slate-300 cursor-pointer">
                    Home Sample Collection / Mobile Technician
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-teal-600 to-teal-500 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer border-none"
                >
                  Schedule Pathology Appointment
                </button>
              </form>
            </div>
          </div>
        )}
      </div>

      {/* EDIT MODAL */}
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
