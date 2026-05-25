import { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { onlineVisitService } from '../../services';

export default function OnlineConsult() {
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [doctors, setDoctors] = useState([]);
  const [sessions, setSessions] = useState([]);
  
  // Booking Form State
  const [selectedDoctorId, setSelectedDoctorId] = useState('');
  const [scheduledAt, setScheduledAt] = useState('');
  const [symptom, setSymptom] = useState('');
  const [statusMsg, setStatusMsg] = useState(null);

  // Live video consult simulation
  const [activeCallSession, setActiveCallSession] = useState(null);
  const [viewingPrescription, setViewingPrescription] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [docRes, sessRes] = await Promise.all([
        onlineVisitService.getDoctors(),
        onlineVisitService.getSessions()
      ]);
      setDoctors(docRes.data.doctors || []);
      setSessions(sessRes.data.sessions || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleBookSession = async (e) => {
    e.preventDefault();
    if (!selectedDoctorId || !scheduledAt) {
      setStatusMsg({ type: 'error', text: 'Please select a dentist and session time.' });
      return;
    }
    try {
      await onlineVisitService.createSession({
        doctor_id: parseInt(selectedDoctorId),
        scheduled_at: scheduledAt,
        symptom
      });
      setStatusMsg({ type: 'success', text: 'Video consultation booked successfully!' });
      setSelectedDoctorId('');
      setScheduledAt('');
      setSymptom('');
      setShowBookingForm(false);
      fetchData();
    } catch (err) {
      setStatusMsg({ type: 'error', text: err.response?.data?.error || 'Failed to book session.' });
    }
  };

  const startConsultation = (session) => {
    setActiveCallSession(session);
  };

  const statusColor = {
    scheduled: 'bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400',
    ongoing: 'bg-blue-100 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400',
    completed: 'bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-400',
    cancelled: 'bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-400',
  };

  if (activeCallSession) {
    return (
      <Layout activeTabTitle="Online Consult">
        <div className="p-6 md:p-8 max-w-6xl mx-auto space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xl font-extrabold text-red-650 flex items-center gap-2">
                <span className="w-3 h-3 bg-red-500 rounded-full animate-ping"></span> Live Consultation Room
              </h2>
              <p className="text-xs text-slate-400 mt-1">Consulting with Dr. {activeCallSession.doctor?.name || 'Dentist'}</p>
            </div>
            <button
              onClick={() => setActiveCallSession(null)}
              className="px-4 py-2 bg-slate-800 text-white rounded-xl text-xs font-bold hover:bg-slate-700 cursor-pointer border-none"
            >
              Leave Consultation
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Video Feeds */}
            <div className="lg:col-span-2 space-y-4">
              <div className="relative aspect-video bg-slate-950 rounded-3xl overflow-hidden shadow-lg border border-slate-850">
                {/* Doctor Feed Mock */}
                <div className="absolute inset-0 flex items-center justify-center text-white/50">
                  <div className="text-center">
                    <span className="text-6xl">🩺</span>
                    <p className="mt-2 text-sm font-semibold">Doctor is connecting video...</p>
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-lg text-white text-xs font-bold">
                  Dr. {activeCallSession.doctor?.name} (Dentist)
                </div>
                
                {/* Patient PiP Feed */}
                <div className="absolute top-4 right-4 w-32 aspect-video bg-slate-800 rounded-xl overflow-hidden border-2 border-white/20 shadow-md">
                  <div className="w-full h-full flex items-center justify-center text-white/30 text-[10px] font-bold">
                    Camera On
                  </div>
                </div>
              </div>

              {/* Call Controls */}
              <div className="flex justify-center items-center gap-4 bg-slate-900 rounded-2xl p-4">
                <button className="w-12 h-12 rounded-full bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center cursor-pointer border-none">
                  🎙️
                </button>
                <button className="w-12 h-12 rounded-full bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center cursor-pointer border-none">
                  📹
                </button>
                <button
                  onClick={() => setActiveCallSession(null)}
                  className="w-12 h-12 rounded-full bg-red-650 hover:bg-red-700 text-white flex items-center justify-center cursor-pointer border-none"
                >
                  🛑
                </button>
              </div>
            </div>

            {/* Chat & Clinical Notes Panel */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800/80 p-5 flex flex-col h-[400px] shadow-sm">
              <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100 pb-3 border-b border-slate-50 dark:border-slate-800/60">Live Chat</h3>
              <div className="flex-1 overflow-y-auto py-4 space-y-3">
                <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl max-w-[85%] text-xs">
                  <p className="font-semibold text-teal-605">Dental Assist</p>
                  <p className="text-slate-600 dark:text-slate-300 mt-1">Welcome! Dr. {activeCallSession.doctor?.name} will join this consult momentarily.</p>
                </div>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Type message to doctor..."
                  className="flex-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:outline-none"
                />
                <button className="px-3 py-2 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold rounded-xl cursor-pointer border-none">Send</button>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout activeTabTitle="Online Consult">
      <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-6">
        
        {/* Header Block */}
        <div className="border-b border-slate-100 dark:border-slate-800 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
              {showBookingForm ? 'Book a Video Consultation' : 'Online Dental Consultations'}
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              {showBookingForm 
                ? 'Consult with premium dentists virtually via fully integrated secure web RTC video calls'
                : 'Manage virtual tooth visits, connect to live consulting sessions, or download prescriptions'}
            </p>
          </div>
          <button
            onClick={() => {
              setShowBookingForm(!showBookingForm);
              setStatusMsg(null);
            }}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs shadow-md transition-all cursor-pointer border-none ${
              showBookingForm 
                ? 'bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300' 
                : 'bg-teal-600 hover:bg-teal-700 text-white'
            }`}
          >
            {showBookingForm ? '← View Sessions' : '📹 Schedule Video Consult'}
          </button>
        </div>

        {statusMsg && (
          <div className={`p-4 rounded-xl text-sm font-medium flex justify-between items-center ${
            statusMsg.type === 'success' ? 'bg-green-50 border border-green-200 text-green-700' : 'bg-red-50 border border-red-200 text-red-600'
          }`}>
            <span>{statusMsg.text}</span>
            <button onClick={() => setStatusMsg(null)} className="font-extrabold cursor-pointer border-none bg-transparent hover:opacity-75">×</button>
          </div>
        )}

        {/* VIEW 1: SESSIONS LIST (Default) */}
        {!showBookingForm && (
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800/80 shadow-sm overflow-hidden">
            {loading ? (
              <div className="p-20 text-center">
                <div className="inline-block w-8 h-8 border-2 border-teal-200 border-t-teal-600 rounded-full animate-spin"></div>
                <p className="text-xs text-slate-400 mt-2 font-medium">Fetching online consultations...</p>
              </div>
            ) : sessions.length === 0 ? (
              <div className="p-20 text-center">
                <div className="text-5xl mb-4">📹</div>
                <h3 className="font-bold text-base text-slate-700 dark:text-slate-350">No online consultation sessions found</h3>
                <p className="text-xs text-slate-400 mt-1">Get immediate virtual support and e-prescriptions from verified dentists.</p>
                <button
                  onClick={() => setShowBookingForm(true)}
                  className="mt-4 px-4 py-2.5 rounded-xl bg-teal-600 text-white font-bold text-xs hover:bg-teal-700 cursor-pointer border-none"
                >
                  Schedule First Session
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-800/40 text-slate-500 font-bold border-b border-slate-100 dark:border-slate-800">
                      <th className="p-4">Dentist</th>
                      <th className="p-4">Scheduled Date</th>
                      <th className="p-4">Prescription / Diagnosis</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 dark:divide-slate-800/50">
                    {sessions.map((sess) => (
                      <tr key={sess.session_id} className="hover:bg-slate-50/20">
                        <td className="p-4 font-semibold text-slate-900 dark:text-slate-100">
                          Dr. {sess.doctor?.name || 'Dentist'}
                          <p className="text-xs font-medium text-slate-400">{sess.doctor?.specialization}</p>
                        </td>
                        <td className="p-4">{new Date(sess.scheduled_at).toLocaleString()}</td>
                        <td className="p-4">
                          {sess.prescription ? (
                            <button
                              onClick={() => setViewingPrescription(sess)}
                              className="text-teal-600 dark:text-teal-400 font-extrabold hover:underline cursor-pointer border-none bg-transparent text-sm"
                            >
                              📄 View Rx Notes
                            </button>
                          ) : (
                            <span className="text-slate-400 italic text-xs">Waiting for consultation</span>
                          )}
                        </td>
                        <td className="p-4">
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${statusColor[sess.status] || 'bg-slate-100'}`}>
                            {sess.status}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          {sess.status === 'scheduled' && (
                            <button
                              onClick={() => startConsultation(sess)}
                              className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold cursor-pointer border-none shadow-sm transition-all"
                            >
                              📹 Join Call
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
        {showBookingForm && (
          <div className="max-w-xl mx-auto">
            <form onSubmit={handleBookSession} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800/80 p-6 space-y-4 shadow-sm">
              <h3 className="font-bold text-sm text-slate-400 uppercase tracking-wider mb-2">Book Video Consultation</h3>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Select Dentist</label>
                <select
                  value={selectedDoctorId}
                  onChange={(e) => setSelectedDoctorId(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm font-semibold"
                >
                  <option value="">-- Select Available Doctor --</option>
                  {doctors.map((doc) => (
                    <option key={doc.doctor_id} value={doc.doctor_id}>
                      Dr. {doc.name} ({doc.specialization} · {doc.clinic?.name})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Requested Consultation Date & Time</label>
                <input
                  type="datetime-local"
                  value={scheduledAt}
                  onChange={(e) => setScheduledAt(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Dental Symptoms / Consultation Notes</label>
                <textarea
                  rows="4"
                  placeholder="Describe your tooth symptoms (e.g. bleeding, wisdom tooth sensitivity, ortho check)..."
                  value={symptom}
                  onChange={(e) => setSymptom(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-teal-600 to-teal-500 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer border-none"
              >
                Schedule & Book Online Consultation
              </button>
            </form>
          </div>
        )}
      </div>

      {/* PRESCRIPTION MODAL */}
      {viewingPrescription && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800/80 p-6 space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-50 dark:border-slate-800/60">
              <h3 className="font-bold text-base">Dental Prescription Notes</h3>
              <button onClick={() => setViewingPrescription(null)} className="text-slate-400 hover:text-slate-600 border-none bg-transparent cursor-pointer font-extrabold text-lg">×</button>
            </div>
            
            <div className="space-y-3">
              <div>
                <p className="text-xs font-bold text-slate-450 uppercase">Prescribing Doctor</p>
                <p className="text-sm font-semibold text-slate-850 dark:text-slate-150">Dr. {viewingPrescription.doctor?.name}</p>
                <p className="text-xs text-slate-450">{viewingPrescription.doctor?.specialization}</p>
              </div>
              
              <div>
                <p className="text-xs font-bold text-slate-450 uppercase">Clinical Advice & Medication</p>
                <p className="text-xs bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-100 dark:border-slate-800/80 text-slate-800 dark:text-slate-200 mt-1 whitespace-pre-line font-mono">
                  {viewingPrescription.prescription}
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => setViewingPrescription(null)}
                className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-350 font-bold text-xs cursor-pointer border-none"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
