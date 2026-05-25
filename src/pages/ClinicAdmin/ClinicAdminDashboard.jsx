import { useState, useEffect } from 'react';
import { useAuth } from '../../store/AuthContext';
import { clinicService } from '../../services';

export default function ClinicAdminDashboard() {
  const { user } = useAuth();
  const [rates, setRates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingRate, setEditingRate] = useState(null);
  const [saveLoading, setSaveLoading] = useState(false);
  const [message, setMessage] = useState('');

  // Placeholder clinic_id — in production, this comes from the user's linked clinic
  const clinicId = 1;

  useEffect(() => {
    loadRates();
  }, []);

  const loadRates = async () => {
    try {
      const res = await clinicService.getRates(clinicId);
      setRates(res.data.rates || []);
    } catch {
      // API may not be running
    } finally {
      setLoading(false);
    }
  };

  const handleSaveRates = async () => {
    setSaveLoading(true);
    setMessage('');
    try {
      await clinicService.updateRates(clinicId, rates);
      setMessage('✅ Rates updated and pushed live!');
      setEditingRate(null);
    } catch (err) {
      setMessage('❌ ' + (err.response?.data?.error || 'Failed to update rates'));
    } finally {
      setSaveLoading(false);
    }
  };

  const updateRate = (idx, field, value) => {
    setRates((prev) => prev.map((r, i) => (i === idx ? { ...r, [field]: value } : r)));
  };

  const addRate = () => {
    setRates((prev) => [
      ...prev,
      { treatment_name: '', category: 'General Dentistry', price_min: 0, price_max: 0, is_range: false },
    ]);
    setEditingRate(rates.length);
  };

  const categories = ['General Dentistry', 'Orthodontics', 'Cosmetic Dentistry', 'Oral Surgery', 'Pediatric Dentistry', 'Endodontics'];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-violet-600 to-purple-600 text-white px-4 md:px-8 py-10">
        <div className="max-w-7xl mx-auto">
          <p className="text-violet-200 text-sm font-medium mb-1">Clinic Admin Dashboard</p>
          <h1 className="text-2xl md:text-3xl font-extrabold">{user?.name || 'Clinic Admin'} 🏥</h1>
          <p className="text-violet-100 text-sm mt-1">Manage your clinic profile, rate charts, and doctor schedules</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { label: 'Active Treatments', value: rates.length, icon: '💊', color: 'text-violet-600' },
            { label: 'Categories', value: [...new Set(rates.map((r) => r.category))].length, icon: '📂', color: 'text-blue-600' },
            { label: 'Min Price', value: rates.length ? '₹' + Math.min(...rates.map((r) => Number(r.price_min))) : '—', icon: '💰', color: 'text-green-600' },
            { label: 'Max Price', value: rates.length ? '₹' + Math.max(...rates.map((r) => Number(r.price_max))) : '—', icon: '📈', color: 'text-amber-600' },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">{s.icon}</span>
                <span className={`text-xl font-extrabold ${s.color}`}>{s.value}</span>
              </div>
              <p className="text-xs text-slate-500 font-medium">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Rate Chart Manager */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between flex-wrap gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900">📋 Live Rate Chart</h2>
              <p className="text-xs text-slate-400 mt-0.5">Updates are pushed live to patients via Socket.io</p>
            </div>
            <div className="flex gap-2">
              <button onClick={addRate} className="px-4 py-2 rounded-lg bg-violet-50 text-violet-600 text-sm font-semibold cursor-pointer border-none hover:bg-violet-100 transition-colors">
                + Add Treatment
              </button>
              <button
                onClick={handleSaveRates}
                disabled={saveLoading}
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-violet-600 to-purple-600 text-white text-sm font-semibold cursor-pointer border-none shadow-sm hover:shadow-md disabled:opacity-50 transition-all"
              >
                {saveLoading ? 'Saving...' : '🚀 Push Live'}
              </button>
            </div>
          </div>

          {message && (
            <div className={`mx-6 mt-4 px-4 py-2 rounded-lg text-sm font-medium ${message.startsWith('✅') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>
              {message}
            </div>
          )}

          {loading ? (
            <div className="p-10 text-center">
              <div className="inline-block w-8 h-8 border-2 border-violet-200 border-t-violet-600 rounded-full animate-spin"></div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                    <th className="px-6 py-3 text-left font-semibold">Treatment</th>
                    <th className="px-6 py-3 text-left font-semibold">Category</th>
                    <th className="px-6 py-3 text-left font-semibold">Min Price (₹)</th>
                    <th className="px-6 py-3 text-left font-semibold">Max Price (₹)</th>
                    <th className="px-6 py-3 text-left font-semibold">Range?</th>
                    <th className="px-6 py-3 text-left font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {rates.map((rate, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-3">
                        {editingRate === idx ? (
                          <input value={rate.treatment_name} onChange={(e) => updateRate(idx, 'treatment_name', e.target.value)} className="w-full px-2 py-1 rounded border border-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-violet-500" />
                        ) : (
                          <span className="font-medium text-slate-800">{rate.treatment_name || '—'}</span>
                        )}
                      </td>
                      <td className="px-6 py-3">
                        {editingRate === idx ? (
                          <select value={rate.category} onChange={(e) => updateRate(idx, 'category', e.target.value)} className="px-2 py-1 rounded border border-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-violet-500 cursor-pointer">
                            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                          </select>
                        ) : (
                          <span className="text-slate-600">{rate.category}</span>
                        )}
                      </td>
                      <td className="px-6 py-3">
                        {editingRate === idx ? (
                          <input type="number" value={rate.price_min} onChange={(e) => updateRate(idx, 'price_min', e.target.value)} className="w-24 px-2 py-1 rounded border border-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-violet-500" />
                        ) : (
                          <span className="font-semibold text-green-700">₹{rate.price_min}</span>
                        )}
                      </td>
                      <td className="px-6 py-3">
                        {editingRate === idx ? (
                          <input type="number" value={rate.price_max} onChange={(e) => updateRate(idx, 'price_max', e.target.value)} className="w-24 px-2 py-1 rounded border border-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-violet-500" />
                        ) : (
                          <span className="font-semibold text-slate-700">₹{rate.price_max}</span>
                        )}
                      </td>
                      <td className="px-6 py-3">
                        <input type="checkbox" checked={rate.is_range} onChange={(e) => updateRate(idx, 'is_range', e.target.checked)} className="w-4 h-4 accent-violet-600 cursor-pointer" />
                      </td>
                      <td className="px-6 py-3">
                        <button
                          onClick={() => setEditingRate(editingRate === idx ? null : idx)}
                          className="px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer border-none transition-colors bg-slate-100 text-slate-600 hover:bg-slate-200"
                        >
                          {editingRate === idx ? 'Done' : 'Edit'}
                        </button>
                      </td>
                    </tr>
                  ))}
                  {rates.length === 0 && (
                    <tr>
                      <td colSpan="6" className="px-6 py-10 text-center text-slate-400">No treatments added yet. Click "Add Treatment" to start.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
