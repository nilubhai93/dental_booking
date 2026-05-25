import { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { clinicAdminService } from '../../services';

export default function DoctorManagement() {
  const clinicId = 1;

  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);

  // Add/Edit modal state
  const [showModal, setShowModal] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [viewingDoctor, setViewingDoctor] = useState(null);
  const [form, setForm] = useState({
    name: '', email: '', phone: '', password: '', specialization: '', experience_years: '',
    available_for_online: false, online_fees: '',
  });
  const [saving, setSaving] = useState(false);

  const specializations = [
    'General Dentist', 'Orthodontist', 'Oral Surgeon', 'Periodontist',
    'Endodontist', 'Pediatric Dentist', 'Prosthodontist', 'Cosmetic Dentist',
  ];

  useEffect(() => {
    loadDoctors();
  }, []);

  const loadDoctors = async () => {
    setLoading(true);
    try {
      const res = await clinicAdminService.getDoctors(clinicId);
      setDoctors(res.data.doctors || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const openAddModal = () => {
    setEditingDoctor(null);
    setForm({ name: '', email: '', phone: '', password: '', specialization: '', experience_years: '', available_for_online: false, online_fees: '' });
    setShowModal(true);
  };

  const openEditModal = (doc) => {
    setEditingDoctor(doc);
    setForm({
      name: doc.name,
      email: doc.user?.email || '',
      phone: doc.user?.phone || '',
      password: '', // Leave blank for editing, only update if typed
      specialization: doc.specialization,
      experience_years: doc.experience_years,
      available_for_online: doc.available_for_online,
      online_fees: doc.online_fees || '',
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      if (editingDoctor) {
        await clinicAdminService.updateDoctor(clinicId, editingDoctor.doctor_id, form);
        setMessage({ type: 'success', text: `Dr. ${form.name} updated successfully!` });
      } else {
        await clinicAdminService.addDoctor(clinicId, form);
        setMessage({ type: 'success', text: `Dr. ${form.name} added to the clinic!` });
      }
      setShowModal(false);
      loadDoctors();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.error || 'Operation failed.' });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (doc) => {
    if (!window.confirm(`Remove Dr. ${doc.name} from the clinic?`)) return;
    try {
      await clinicAdminService.deleteDoctor(clinicId, doc.doctor_id);
      setMessage({ type: 'success', text: `Dr. ${doc.name} removed.` });
      loadDoctors();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.error || 'Failed to remove doctor.' });
    }
  };

  return (
    <Layout>
      {/* Header */}
      <div className="bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-600 text-white px-4 py-6 sm:px-6 sm:py-8 md:px-10 md:py-10">
        <p className="text-violet-200 text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-1">Clinic Admin</p>
        <h1 className="text-lg sm:text-2xl md:text-3xl font-extrabold leading-tight">Doctor Management 👨‍⚕️</h1>
        <p className="text-violet-100 text-xs sm:text-sm mt-1">Add, edit, and manage your clinic's dental team</p>
      </div>

      <div className="p-3 sm:p-5 md:p-8 max-w-7xl mx-auto space-y-4 sm:space-y-6">
        {message && (
          <div className={`p-3 sm:p-4 rounded-xl text-sm font-medium flex justify-between items-center ${
            message.type === 'success' ? 'bg-green-50 border border-green-200 text-green-700' : 'bg-red-50 border border-red-200 text-red-600'
          }`}>
            <span>{message.text}</span>
            <button onClick={() => setMessage(null)} className="font-extrabold cursor-pointer border-none bg-transparent hover:opacity-75">×</button>
          </div>
        )}

        {/* Header Row */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <h2 className="text-base sm:text-xl font-extrabold text-slate-900">Active Doctors ({doctors.length})</h2>
            <p className="text-xs text-slate-400 mt-0.5">Manage your dental practitioners and their availability</p>
          </div>
          <button
            onClick={openAddModal}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white font-bold text-xs shadow-md hover:shadow-lg transition-all cursor-pointer border-none"
          >
            + Add New Doctor
          </button>
        </div>

        {/* Doctor Cards */}
        {loading ? (
          <div className="p-20 text-center">
            <div className="inline-block w-8 h-8 border-2 border-violet-200 border-t-violet-600 rounded-full animate-spin"></div>
          </div>
        ) : doctors.length === 0 ? (
          <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-slate-100 p-10 sm:p-16 text-center">
            <div className="text-5xl mb-4">👨‍⚕️</div>
            <h3 className="font-bold text-base text-slate-700">No doctors added yet</h3>
            <p className="text-xs text-slate-400 mt-1">Click "Add New Doctor" to build your team.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {doctors.map((doc) => (
              <div key={doc.doctor_id} className="bg-white dark:bg-slate-900 rounded-xl sm:rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800/80 p-4 sm:p-5 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center font-bold text-lg sm:text-xl shrink-0">
                      {doc.name[0]?.toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-sm sm:text-base text-slate-900 truncate">Dr. {doc.name}</h3>
                      <p className="text-[10px] sm:text-xs text-violet-600 font-semibold">{doc.specialization}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-3">
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] sm:text-xs font-semibold">
                    {doc.experience_years} yrs exp
                  </span>
                  {doc.available_for_online && (
                    <span className="px-2 py-0.5 rounded-full bg-green-50 text-green-700 text-[10px] sm:text-xs font-semibold">
                      🟢 Online
                    </span>
                  )}
                  {doc.online_fees > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] sm:text-xs font-semibold">
                      ₹{doc.online_fees} fee
                    </span>
                  )}
                </div>

                <div className="flex gap-2 pt-2 border-t border-slate-50">
                  <button
                    onClick={() => setViewingDoctor(doc)}
                    className="flex-1 py-2 rounded-lg bg-blue-50 text-blue-600 text-xs font-bold cursor-pointer border-none hover:bg-blue-100 transition-colors"
                  >
                    View
                  </button>
                  <button
                    onClick={() => openEditModal(doc)}
                    className="flex-1 py-2 rounded-lg bg-violet-50 text-violet-600 text-xs font-bold cursor-pointer border-none hover:bg-violet-100 transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(doc)}
                    className="flex-1 py-2 rounded-lg bg-red-50 text-red-600 text-xs font-bold cursor-pointer border-none hover:bg-red-100 transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800/80 p-5 sm:p-6 space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-50 dark:border-slate-800/60">
              <h3 className="font-bold text-base">{editingDoctor ? 'Edit Doctor' : 'Add New Doctor'}</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600 border-none bg-transparent cursor-pointer font-extrabold text-lg">×</button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Full Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  placeholder="Dr. John Smith"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                    placeholder="doctor@clinic.com"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Phone</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    required
                    placeholder="+91 1234567890"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">
                  {editingDoctor ? 'Change Password (Optional)' : 'Password'}
                </label>
                <input
                  type="password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required={!editingDoctor}
                  placeholder={editingDoctor ? "Leave blank to keep unchanged" : "Secure password for doctor login"}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Specialization</label>
                <select
                  value={form.specialization}
                  onChange={(e) => setForm({ ...form, specialization: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm cursor-pointer"
                >
                  <option value="">-- Select --</option>
                  {specializations.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Experience (yrs)</label>
                  <input
                    type="number"
                    value={form.experience_years}
                    onChange={(e) => setForm({ ...form, experience_years: e.target.value })}
                    required
                    min="0"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Online Fee (₹)</label>
                  <input
                    type="number"
                    value={form.online_fees}
                    onChange={(e) => setForm({ ...form, online_fees: e.target.value })}
                    min="0"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
                  />
                </div>
              </div>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.available_for_online}
                  onChange={(e) => setForm({ ...form, available_for_online: e.target.checked })}
                  className="w-4 h-4 accent-violet-600"
                />
                <span className="text-sm font-semibold text-slate-700">Available for online consultations</span>
              </label>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm cursor-pointer border-none"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white font-bold text-sm cursor-pointer border-none disabled:opacity-50"
                >
                  {saving ? 'Saving...' : editingDoctor ? 'Save Changes' : 'Add Doctor'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Doctor Modal */}
      {viewingDoctor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800/80 p-5 sm:p-6 space-y-5">
            <div className="flex justify-between items-start pb-4 border-b border-slate-50 dark:border-slate-800/60">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xl shrink-0">
                  {viewingDoctor.name[0]?.toUpperCase()}
                </div>
                <div>
                  <h3 className="font-extrabold text-lg text-slate-900">Dr. {viewingDoctor.name}</h3>
                  <p className="text-xs font-semibold text-blue-600">{viewingDoctor.specialization}</p>
                </div>
              </div>
              <button onClick={() => setViewingDoctor(null)} className="text-slate-400 hover:text-slate-600 border-none bg-transparent cursor-pointer font-extrabold text-lg">×</button>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Contact Information</p>
                <div className="bg-slate-50 rounded-xl p-3 space-y-2">
                  <div className="flex items-center gap-2 text-sm text-slate-700">
                    <span className="w-5 text-center">✉️</span> {viewingDoctor.user?.email || 'N/A'}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-700">
                    <span className="w-5 text-center">📞</span> {viewingDoctor.user?.phone || 'N/A'}
                  </div>
                </div>
              </div>

              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Professional Details</p>
                <div className="bg-slate-50 rounded-xl p-3 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Experience</span>
                    <span className="font-semibold text-slate-800">{viewingDoctor.experience_years} Years</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Online Consultation</span>
                    {viewingDoctor.available_for_online ? (
                      <span className="font-bold text-green-600 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Available</span>
                    ) : (
                      <span className="font-bold text-slate-400">Not Available</span>
                    )}
                  </div>
                  {viewingDoctor.available_for_online && (
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Consultation Fee</span>
                      <span className="font-bold text-slate-800">₹{viewingDoctor.online_fees || 0}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => setViewingDoctor(null)}
                className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition-all cursor-pointer border-none"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
