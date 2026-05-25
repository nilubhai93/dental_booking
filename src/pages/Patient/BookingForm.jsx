import React, { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { appointmentService, clinicService } from '../../services';
import Layout from '../../components/Layout';
import { useAuth } from '../../store/AuthContext';

export default function BookingForm() {
  const { doctorId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();

  // The clinic_id should be passed in the location state when navigating here.
  // If not, we would normally fetch the doctor details to get it, but for now we assume it's passed.
  const clinicId = location.state?.clinicId || null;
  const doctorName = location.state?.doctorName || 'Doctor';
  const clinicName = location.state?.clinicName || 'Clinic';
  const doctorSpec = location.state?.doctorSpec || '';

  const [formData, setFormData] = useState({
    treatment: '',
    symptoms: '',
    type: 'regular',
    date: '',
    timeSlot: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Hardcoded slots for demo purposes
  const availableSlots = [
    '09:00 AM',
    '10:00 AM',
    '11:00 AM',
    '02:00 PM',
    '03:00 PM',
    '05:00 PM'
  ];

  useEffect(() => {
    if (!clinicId) {
      setError("Clinic information missing. Please return to the search page and try again.");
    }
  }, [clinicId]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!clinicId) return;

    if (!formData.date || !formData.timeSlot) {
      setError("Please select both a date and a time slot.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Convert date + timeSlot into a full date_time string
      // Simplified conversion for demo
      const timeString = formData.timeSlot;
      const isPM = timeString.includes('PM');
      let [hours, minutes] = timeString.split(' ')[0].split(':');
      hours = parseInt(hours);
      if (isPM && hours !== 12) hours += 12;
      if (!isPM && hours === 12) hours = 0;

      const dateTime = new Date(`${formData.date}T${hours.toString().padStart(2, '0')}:${minutes}:00`);

      await appointmentService.book({
        clinic_id: clinicId,
        doctor_id: doctorId,
        date_time: dateTime.toISOString(),
        symptom: formData.symptoms,
        treatment: formData.treatment,
        type: formData.type
      });

      // Navigate to patient appointments on success
      navigate('/patient/appointments', {
        state: { message: `Appointment Confirmed with Dr. ${doctorName.replace('Dr. ', '')} on ${dateTime.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}` }
      });

    } catch (err) {
      setError(err.response?.data?.error || 'Failed to book appointment.');
      setLoading(false);
    }
  };

  return (
    <Layout activeTabTitle="Book Appointment">
      <div className="bg-slate-50 min-h-screen py-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <button
            onClick={() => navigate(-1)}
            className="mb-6 text-sm text-teal-600 font-bold bg-transparent border-none cursor-pointer flex items-center gap-1 hover:underline"
          >
            ← Back to Clinic
          </button>

          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
            <div className="bg-gradient-to-r from-teal-600 to-emerald-600 p-8 text-white relative">
              <div className="absolute top-0 right-0 p-8 opacity-10 text-9xl">📅</div>
              <h1 className="text-3xl font-extrabold relative z-10">Book Appointment</h1>
              <p className="mt-2 text-teal-100 font-medium relative z-10">
                You are booking an appointment at <strong className="text-white">{clinicName}</strong>
              </p>
            </div>

            <div className="p-8">
              {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm font-semibold flex items-center gap-2">
                  <span>⚠️</span> {error}
                </div>
              )}

              <div className="mb-8 p-5 bg-teal-50 rounded-2xl flex items-center gap-4">
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-sm text-xl font-bold text-teal-600">
                  {doctorName[0] || 'D'}
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-800 text-lg">Dr. {doctorName.replace('Dr. ', '')}</h3>
                  <p className="text-teal-700 text-sm font-semibold">{doctorSpec || 'Dentist'}</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Patient Name</label>
                    <input
                      type="text"
                      value={user?.name || ''}
                      disabled
                      className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-500 font-medium cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Appointment Type</label>
                    <select
                      name="type"
                      value={formData.type}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none text-slate-700 font-medium"
                    >
                      <option value="regular">Regular Visit</option>
                      <option value="urgent">Urgent / Emergency</option>
                      <option value="online">Online Consultation</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Treatment (Optional)</label>
                    <input
                      type="text"
                      name="treatment"
                      value={formData.treatment}
                      onChange={handleInputChange}
                      placeholder="e.g. Root Canal, Braces"
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none text-slate-700 font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Symptoms</label>
                    <input
                      type="text"
                      name="symptoms"
                      value={formData.symptoms}
                      onChange={handleInputChange}
                      placeholder="e.g. Tooth Pain, Bleeding Gums"
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none text-slate-700 font-medium"
                    />
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-6 mt-6">
                  <h3 className="text-lg font-extrabold text-slate-800 mb-4">Select Date & Time</h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Appointment Date</label>
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleInputChange}
                        min={new Date().toISOString().split('T')[0]}
                        required
                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none text-slate-700 font-medium"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Available Slots</label>
                      <div className="grid grid-cols-2 gap-3">
                        {availableSlots.map(slot => (
                          <button
                            type="button"
                            key={slot}
                            disabled={!formData.date}
                            onClick={() => setFormData({ ...formData, timeSlot: slot })}
                            className={`py-2 px-3 rounded-xl text-sm font-bold transition-all border ${!formData.date
                                ? 'bg-slate-50 border-slate-100 text-slate-300 cursor-not-allowed'
                                : formData.timeSlot === slot
                                  ? 'bg-teal-600 border-teal-600 text-white shadow-md'
                                  : 'bg-white border-slate-200 text-slate-600 hover:border-teal-500 hover:text-teal-600 cursor-pointer'
                              }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                      {!formData.date && <p className="text-xs text-amber-500 mt-2 font-medium">Please select a date first</p>}
                    </div>
                  </div>
                </div>

                <div className="pt-6">
                  <button
                    type="submit"
                    disabled={loading || !clinicId}
                    className="w-full py-4 bg-slate-900 hover:bg-black text-white rounded-xl font-extrabold text-lg shadow-xl cursor-pointer transition-all disabled:opacity-50 disabled:cursor-not-allowed border-none"
                  >
                    {loading ? 'Confirming...' : 'Confirm Booking'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
