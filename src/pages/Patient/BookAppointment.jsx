import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Layout from '../../components/Layout';
import { clinicService, appointmentService } from '../../services';

export default function BookAppointment() {
  const location = useLocation();
  const [showBookingForm, setShowBookingForm] = useState(false);

  // Booking scheduler states
  const [clinicSearch, setClinicSearch] = useState('');
  const [clinics, setClinics] = useState([]);
  const [selectedClinic, setSelectedClinic] = useState(null);
  const [selectedDoctorId, setSelectedDoctorId] = useState('');
  const [bookingDateTime, setBookingDateTime] = useState('');
  const [bookingSymptom, setBookingSymptom] = useState('');
  const [bookingStatusMsg, setBookingStatusMsg] = useState(null);

  // Booked list states
  const [bookedAppts, setBookedAppts] = useState([]);
  const [loadingList, setLoadingList] = useState(true);

  // Rescheduling modal states
  const [editingAppt, setEditingAppt] = useState(null);
  const [cancelingAppt, setCancelingAppt] = useState(null);
  const [editApptDate, setEditApptDate] = useState('');
  const [editApptSymptom, setEditApptSymptom] = useState('');

  const fetchBookedAppointments = async () => {
    setLoadingList(true);
    try {
      const res = await appointmentService.getAll();
      const list = res.data.appointments || [];
      setBookedAppts(list);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingList(false);
    }
  };

  const fetchClinics = async () => {
    try {
      const res = await clinicService.search({ name: clinicSearch });
      setClinics(res.data.clinics || []);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchBookedAppointments();
    if (location.state?.message) {
      setBookingStatusMsg({ type: 'success', text: location.state.message });
      // clear the state so it doesn't stay on reload
      window.history.replaceState({}, document.title)
    }
  }, [location.state]);

  useEffect(() => {
    if (showBookingForm) {
      fetchClinics();
    }
  }, [clinicSearch, showBookingForm]);

  const handleRegularBook = async (e) => {
    e.preventDefault();
    if (!selectedClinic || !selectedDoctorId || !bookingDateTime) {
      setBookingStatusMsg({ type: 'error', text: 'Please fill in all booking fields.' });
      return;
    }

    try {
      await appointmentService.book({
        clinic_id: selectedClinic.clinic_id,
        doctor_id: parseInt(selectedDoctorId),
        date_time: bookingDateTime,
        symptom: bookingSymptom,
        type: 'regular'
      });
      setBookingStatusMsg({ type: 'success', text: 'Appointment booked successfully!' });
      setSelectedDoctorId('');
      setBookingDateTime('');
      setBookingSymptom('');
      setSelectedClinic(null);
      setShowBookingForm(false);
      fetchBookedAppointments();
    } catch (err) {
      setBookingStatusMsg({ type: 'error', text: err.response?.data?.error || 'Failed to book appointment.' });
    }
  };

  const confirmCancelAppt = async () => {
    if (!cancelingAppt) return;
    try {
      await appointmentService.update(cancelingAppt, { status: 'cancelled' });
      setBookingStatusMsg({ type: 'success', text: 'Appointment cancelled successfully.' });
      setCancelingAppt(null);
      fetchBookedAppointments();
    } catch (err) {
      setBookingStatusMsg({ type: 'error', text: err.response?.data?.error || 'Failed to cancel.' });
      setCancelingAppt(null);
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
      setBookingStatusMsg({ type: 'success', text: 'Appointment rescheduled successfully!' });
      setEditingAppt(null);
      fetchBookedAppointments();
    } catch (err) {
      setBookingStatusMsg({ type: 'error', text: err.response?.data?.error || 'Failed to update.' });
    }
  };

  const statusColor = {
    pending: 'bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400',
    confirmed: 'bg-teal-100 text-teal-700 dark:bg-teal-950/40 dark:text-teal-400',
    completed: 'bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-400',
    cancelled: 'bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-400',
    no_show: 'bg-slate-100 text-slate-600 dark:bg-slate-800/40 dark:text-slate-400',
  };

  return (
    <Layout activeTabTitle="Booked Appointment">
      <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-6">

        {/* Header Block */}
        <div className="border-b border-slate-100 dark:border-slate-800 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
              {showBookingForm ? 'Book a New Dental Visit' : 'My Booked Appointments'}
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              {showBookingForm
                ? 'Select a clinic, review rates, and choose your preferred dentist'
                : 'View, reschedule, or cancel your scheduled appointments'}
            </p>
          </div>
          <button
            onClick={() => {
              setShowBookingForm(!showBookingForm);
              setBookingStatusMsg(null);
              setSelectedClinic(null);
            }}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs shadow-md transition-all cursor-pointer border-none ${showBookingForm
                ? 'bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                : 'bg-teal-600 hover:bg-teal-700 text-white'
              }`}
          >
            {showBookingForm ? '← View Booked List' : '➕ Book New Appointment'}
          </button>
        </div>

        {bookingStatusMsg && (
          <div className={`p-4 rounded-xl text-sm font-medium flex justify-between items-center ${bookingStatusMsg.type === 'success'
              ? 'bg-green-50 border border-green-200 text-green-700'
              : 'bg-red-50 border border-red-200 text-red-600'
            }`}>
            <span>{bookingStatusMsg.text}</span>
            <button onClick={() => setBookingStatusMsg(null)} className="font-extrabold cursor-pointer border-none bg-transparent hover:opacity-75">×</button>
          </div>
        )}

        {/* VIEW 1: BOOKED LIST (Default) */}
        {!showBookingForm && (
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800/80 shadow-sm overflow-hidden">
            {loadingList ? (
              <div className="p-20 text-center">
                <div className="inline-block w-8 h-8 border-2 border-teal-200 border-t-teal-600 rounded-full animate-spin"></div>
                <p className="text-xs text-slate-400 mt-2 font-medium">Fetching scheduled visits...</p>
              </div>
            ) : bookedAppts.length === 0 ? (
              <div className="p-20 text-center">
                <div className="text-5xl mb-4">📅</div>
                <h3 className="font-bold text-base text-slate-700 dark:text-slate-350">No scheduled visits found</h3>
                <p className="text-xs text-slate-400 mt-1">Book your regular dental checkup today.</p>
                <button
                  onClick={() => setShowBookingForm(true)}
                  className="mt-4 px-4 py-2.5 rounded-xl bg-teal-600 text-white font-bold text-xs hover:bg-teal-700 cursor-pointer border-none"
                >
                  Schedule First Appointment
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-800/40 text-slate-500 font-bold border-b border-slate-100 dark:border-slate-800">
                      <th className="p-4">Doctor & Clinic</th>
                      <th className="p-4">Type</th>
                      <th className="p-4">Scheduled Date</th>
                      <th className="p-4">Symptom</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 dark:divide-slate-800/50">
                    {bookedAppts.map((appt) => (
                      <tr key={appt.appt_id} className="hover:bg-slate-50/20">
                        <td className="p-4">
                          <p className="font-semibold text-slate-900 dark:text-slate-100">{appt.doctor?.name || 'Dentist'}</p>
                          <p className="text-xs text-slate-400">{appt.clinic?.name}</p>
                        </td>
                        <td className="p-4 text-xs font-bold text-slate-500 uppercase">{appt.type}</td>
                        <td className="p-4">{new Date(appt.date_time).toLocaleString()}</td>
                        <td className="p-4 text-xs italic text-slate-500">"{appt.symptom || 'N/A'}"</td>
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
                                onClick={() => setCancelingAppt(appt.appt_id)}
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
          <div className="space-y-6">
            {!selectedClinic ? (
              <div className="space-y-6">
                <div className="flex gap-3 max-w-md">
                  <input
                    type="text"
                    placeholder="Search clinic by name or city..."
                    value={clinicSearch}
                    onChange={(e) => setClinicSearch(e.target.value)}
                    className="flex-1 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {clinics.map((clinic) => (
                    <div key={clinic.clinic_id} className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800/80 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="px-2 py-0.5 rounded bg-teal-50 dark:bg-teal-950/20 text-teal-600 dark:text-teal-400 text-[10px] font-bold uppercase tracking-wider">Verified Clinic</span>
                          <h3 className="font-bold text-lg mt-2 text-slate-900 dark:text-slate-100">{clinic.name}</h3>
                          <p className="text-xs text-slate-400 mt-1">📍 {clinic.address}</p>
                          <p className="text-xs text-slate-400">📞 {clinic.phone}</p>
                        </div>
                        {clinic.rating && (
                          <div className="bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400 px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1">
                            ⭐ {clinic.rating}
                          </div>
                        )}
                      </div>

                      {clinic.rateCharts?.length > 0 && (
                        <div className="mt-4 border-t border-slate-50 dark:border-slate-800/60 pt-3">
                          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Starting Treatment Prices</h4>
                          <div className="grid grid-cols-2 gap-2 mt-2">
                            {clinic.rateCharts.slice(0, 4).map((rate) => (
                              <div key={rate.rate_id} className="text-xs">
                                <span className="font-semibold text-slate-600 dark:text-slate-300">{rate.treatment_name}:</span>{' '}
                                <span className="text-teal-600 dark:text-teal-400 font-bold">₹{rate.price_min}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="mt-6">
                        <button
                          onClick={() => { setSelectedClinic(clinic); setBookingStatusMsg(null); }}
                          className="w-full py-2.5 rounded-xl bg-teal-600 text-white font-bold text-xs hover:bg-teal-700 transition-colors cursor-pointer border-none"
                        >
                          Select Clinic & View Doctors
                        </button>
                      </div>
                    </div>
                  ))}
                  {clinics.length === 0 && (
                    <div className="col-span-2 p-10 text-center text-slate-400">
                      No dental clinics matching search query.
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800/80 p-6 space-y-6">
                <div className="flex justify-between items-start pb-4 border-b border-slate-50 dark:border-slate-800/60">
                  <div>
                    <button onClick={() => setSelectedClinic(null)} className="text-xs text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 font-semibold mb-2 flex items-center gap-1 cursor-pointer bg-transparent border-none">
                      ← Back to Search
                    </button>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">{selectedClinic.name}</h3>
                    <p className="text-xs text-slate-400 mt-1">📍 {selectedClinic.address}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-bold text-sm text-slate-400 uppercase tracking-wider mb-3">Treatment Rate Chart</h4>
                    <div className="border border-slate-100 dark:border-slate-800/60 rounded-xl overflow-hidden">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="bg-slate-50 dark:bg-slate-800/40 text-slate-500 font-bold border-b border-slate-100 dark:border-slate-800">
                            <th className="p-3">Treatment</th>
                            <th className="p-3">Category</th>
                            <th className="p-3">Fee / Range</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50 dark:divide-slate-800/50">
                          {selectedClinic.rateCharts?.map((rate) => (
                            <tr key={rate.rate_id} className="hover:bg-slate-50/20">
                              <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">{rate.treatment_name}</td>
                              <td className="p-3 capitalize">{rate.category}</td>
                              <td className="p-3 text-teal-600 dark:text-teal-400 font-bold">
                                {rate.is_range ? `₹${rate.price_min} - ₹${rate.price_max}` : `₹${rate.price_min}`}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-bold text-sm text-slate-400 uppercase tracking-wider mb-3">Schedule Your Appointment</h4>
                    <form onSubmit={handleRegularBook} className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Select Doctor</label>
                        <select
                          value={selectedDoctorId}
                          onChange={(e) => setSelectedDoctorId(e.target.value)}
                          required
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm font-semibold"
                        >
                          <option value="">-- Choose Doctor --</option>
                          {selectedClinic.doctors?.map((doc) => (
                            <option key={doc.doctor_id} value={doc.doctor_id}>
                              {doc.name} ({doc.specialization} · {doc.experience_years} yrs exp)
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Preferred Date & Time</label>
                        <input
                          type="datetime-local"
                          value={bookingDateTime}
                          onChange={(e) => setBookingDateTime(e.target.value)}
                          required
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Symptoms / Notes</label>
                        <textarea
                          rows="3"
                          placeholder="Brief description of your problem (optional)..."
                          value={bookingSymptom}
                          onChange={(e) => setBookingSymptom(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                        ></textarea>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-3.5 rounded-xl bg-gradient-to-r from-teal-600 to-teal-500 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer border-none"
                      >
                        Confirm & Book Appointment
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* EDIT MODAL */}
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

      {/* CANCEL MODAL */}
      {cancelingAppt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800/80 p-6 space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-50 dark:border-slate-800/60">
              <h3 className="font-bold text-base text-red-600">Cancel Appointment</h3>
              <button onClick={() => setCancelingAppt(null)} className="text-slate-400 hover:text-slate-600 border-none bg-transparent cursor-pointer font-extrabold text-lg">×</button>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Are you sure you want to cancel this appointment? This action cannot be undone.
            </p>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setCancelingAppt(null)}
                className="flex-1 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-sm cursor-pointer border-none"
              >
                No, Keep it
              </button>
              <button
                type="button"
                onClick={confirmCancelAppt}
                className="flex-1 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm cursor-pointer border-none"
              >
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
