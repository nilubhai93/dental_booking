import { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { appointmentService } from '../../services';

export default function BookUrgentCare() {
  const [showMatchForm, setShowMatchForm] = useState(false);

  // Matcher states
  const [urgentSymptom, setUrgentSymptom] = useState('');
  const [urgentLoading, setUrgentLoading] = useState(false);
  const [urgentResult, setUrgentResult] = useState(null);
  const [locStatus, setLocStatus] = useState('idle');
  const [coords, setCoords] = useState({ lat: '', lng: '' });

  // List states
  const [urgentAppts, setUrgentAppts] = useState([]);
  const [loadingList, setLoadingList] = useState(true);
  const [statusMsg, setStatusMsg] = useState(null);

  const detectLocation = () => {
    setLocStatus('detecting');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLocStatus('ready');
      },
      () => setLocStatus('error'),
      { timeout: 8000 }
    );
  };

  const fetchUrgentAppts = async () => {
    setLoadingList(true);
    try {
      const res = await appointmentService.getAll();
      const list = (res.data.appointments || []).filter((a) => a.type === 'urgent');
      setUrgentAppts(list);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    fetchUrgentAppts();
    detectLocation();
  }, []);

  const handleUrgentSubmit = async (e) => {
    e.preventDefault();
    if (!urgentSymptom || locStatus !== 'ready') return;
    setUrgentLoading(true);
    setUrgentResult(null);
    try {
      const res = await appointmentService.bookUrgent({
        lat: coords.lat,
        lng: coords.lng,
        symptom: urgentSymptom
      });
      setUrgentResult(res.data);
      setStatusMsg({ type: 'success', text: 'Urgent Care slot matched and booked!' });
      setUrgentSymptom('');
      setShowMatchForm(false);
      fetchUrgentAppts();
    } catch (err) {
      setUrgentResult({ error: err.response?.data?.error || 'Failed to match nearest clinic.' });
    } finally {
      setUrgentLoading(false);
    }
  };

  const handleCancelMatch = async (apptId) => {
    if (!window.confirm('Are you sure you want to cancel this emergency request?')) return;
    try {
      await appointmentService.update(apptId, { status: 'cancelled' });
      setStatusMsg({ type: 'success', text: 'Urgent match cancelled.' });
      fetchUrgentAppts();
    } catch (err) {
      setStatusMsg({ type: 'error', text: err.response?.data?.error || 'Failed to cancel.' });
    }
  };

  const statusColor = {
    pending: 'bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400',
    confirmed: 'bg-teal-100 text-teal-700 dark:bg-teal-950/40 dark:text-teal-400',
    completed: 'bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-400',
    cancelled: 'bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-400',
  };

  return (
    <Layout activeTabTitle="Booked Urgent Care">
      <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-6">

        {/* Header Block */}
        <div className="border-b border-slate-100 dark:border-slate-800 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-red-600 dark:text-red-400 flex items-center gap-2">
              🚨 {showMatchForm ? 'Emergency Matching' : 'My Booked Urgent Care'}
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              {showMatchForm
                ? 'Get matched with the nearest available dental clinic immediately'
                : 'Monitor or cancel matched emergency clinic requests'}
            </p>
          </div>
          <button
            onClick={() => {
              setShowMatchForm(!showMatchForm);
              setUrgentResult(null);
              setStatusMsg(null);
            }}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs shadow-md transition-all cursor-pointer border-none ${showMatchForm
                ? 'bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                : 'bg-red-500 hover:bg-red-600 text-white'
              }`}
          >
            {showMatchForm ? '← View Match List' : '➕ Match Urgent Clinic'}
          </button>
        </div>

        {statusMsg && (
          <div className={`p-4 rounded-xl text-sm font-medium flex justify-between items-center ${statusMsg.type === 'success' ? 'bg-green-50 border border-green-200 text-green-700' : 'bg-red-50 border border-red-200 text-red-600'
            }`}>
            <span>{statusMsg.text}</span>
            <button onClick={() => setStatusMsg(null)} className="font-extrabold cursor-pointer border-none bg-transparent hover:opacity-75">×</button>
          </div>
        )}

        {/* VIEW 1: BOOKED URGENT MATCHES (Default) */}
        {!showMatchForm && (
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800/80 shadow-sm overflow-hidden">
            {loadingList ? (
              <div className="p-20 text-center">
                <div className="inline-block w-8 h-8 border-2 border-red-300 border-t-red-500 rounded-full animate-spin"></div>
                <p className="text-xs text-slate-400 mt-2 font-medium">Checking live matches...</p>
              </div>
            ) : urgentAppts.length === 0 ? (
              <div className="p-20 text-center">
                <div className="text-5xl mb-4">🚑</div>
                <h3 className="font-bold text-base text-slate-700 dark:text-slate-350">No urgent requests found</h3>
                <p className="text-xs text-slate-400 mt-1">If you are experiencing acute pain, find dentists now.</p>
                <button
                  onClick={() => setShowMatchForm(true)}
                  className="mt-4 px-4 py-2.5 rounded-xl bg-red-500 text-white font-bold text-xs hover:bg-red-600 cursor-pointer border-none"
                >
                  Locate Dentist Now
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-800/40 text-slate-500 font-bold border-b border-slate-100 dark:border-slate-800">
                      <th className="p-4">Clinic & Doctor</th>
                      <th className="p-4">Matched Date</th>
                      <th className="p-4">Emergency Symptom</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 dark:divide-slate-800/50">
                    {urgentAppts.map((appt) => (
                      <tr key={appt.appt_id} className="hover:bg-slate-50/20">
                        <td className="p-4">
                          <p className="font-semibold text-slate-900 dark:text-slate-100">{appt.clinic?.name || 'Clinic'}</p>
                          <p className="text-xs text-slate-450">{appt.doctor?.name || 'Assigned Doctor'}</p>
                        </td>
                        <td className="p-4">{new Date(appt.date_time).toLocaleString()}</td>
                        <td className="p-4 text-xs font-bold text-red-500">⚡ {appt.symptom}</td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${statusColor[appt.status]}`}>
                            {appt.status}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          {(appt.status === 'confirmed' || appt.status === 'pending') && (
                            <button
                              onClick={() => handleCancelMatch(appt.appt_id)}
                              className="px-2.5 py-1 rounded bg-red-50 hover:bg-red-100 dark:bg-red-950/40 dark:hover:bg-red-900/60 text-red-600 dark:text-red-400 text-xs font-bold cursor-pointer border-none transition-colors"
                            >
                              Cancel Request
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
        )}

        {/* VIEW 2: SCHEDULING FORM */}
        {showMatchForm && (
          <div className="max-w-xl mx-auto space-y-6">
            <div className={`px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-2 ${locStatus === 'ready' ? 'bg-green-50 border border-green-200 text-green-700' :
                locStatus === 'detecting' ? 'bg-blue-50 border border-blue-200 text-blue-700' :
                  locStatus === 'error' ? 'bg-red-50 border border-red-200 text-red-600' :
                    'bg-slate-50 border border-slate-200 text-slate-600 dark:bg-slate-900'
              }`}>
              {locStatus === 'detecting' && <><div className="w-4 h-4 border-2 border-blue-300 border-t-blue-600 rounded-full animate-spin"></div> Detecting your live GPS location...</>}
              {locStatus === 'ready' && <>📍 Location detected ({Number(coords.lat).toFixed(4)}, {Number(coords.lng).toFixed(4)})</>}
              {locStatus === 'error' && <>❌ Could not detect GPS coordinates. <button onClick={detectLocation} className="underline cursor-pointer bg-transparent border-none text-red-600 font-semibold">Retry Location</button></>}
              {locStatus === 'idle' && <>🛰️ Location required. <button onClick={detectLocation} className="underline cursor-pointer bg-transparent border-none text-teal-600 font-semibold">Detect Location</button></>}
            </div>

            <form onSubmit={handleUrgentSubmit} className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800/80 p-6 space-y-4">
              <h3 className="font-bold text-sm text-slate-400 uppercase tracking-wider mb-2">Select Your Acute Pain / Symptom</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { val: 'Severe toothache', icon: '🦷' },
                  { val: 'Broken/chipped tooth', icon: '💔' },
                  { val: 'Swelling/abscess', icon: '🔴' },
                  { val: 'Bleeding gums', icon: '🩸' },
                  { val: 'Lost filling/crown', icon: '👑' },
                  { val: 'Jaw pain', icon: '😣' },
                ].map((s) => (
                  <button
                    key={s.val}
                    type="button"
                    onClick={() => setUrgentSymptom(s.val)}
                    className={`px-4 py-3 rounded-xl border text-sm font-semibold text-left flex items-center gap-2 cursor-pointer transition-all ${urgentSymptom === s.val
                        ? 'border-red-500 bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-400 shadow-sm'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-700 dark:text-slate-300 hover:border-slate-300'
                      }`}
                  >
                    <span className="text-lg">{s.icon}</span>
                    {s.val}
                  </button>
                ))}
              </div>

              <button
                type="submit"
                disabled={urgentLoading || !urgentSymptom || locStatus !== 'ready'}
                className="w-full py-3.5 mt-4 rounded-xl bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold text-sm shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer border-none"
              >
                {urgentLoading ? 'Searching nearest dentists...' : '🚑 Find Nearest Dentist Immediately'}
              </button>
            </form>

            {urgentResult && urgentResult.error && (
              <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center text-red-600 font-semibold">
                😔 {urgentResult.error}
              </div>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
}
