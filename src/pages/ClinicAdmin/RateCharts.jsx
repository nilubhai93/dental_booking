import { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { clinicAdminService } from '../../services';

export default function RateCharts() {
  const clinicId = 1;

  const [rates, setRates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingRate, setEditingRate] = useState(null);
  const [saveLoading, setSaveLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const categories = [
    'General Dentistry', 'Orthodontics', 'Cosmetic Dentistry',
    'Oral Surgery', 'Pediatric Dentistry', 'Endodontics',
  ];

  useEffect(() => {
    loadRates();
  }, []);

  const loadRates = async () => {
    setLoading(true);
    try {
      const res = await clinicAdminService.getRates(clinicId);
      setRates(res.data.rates || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveRates = async () => {
    setSaveLoading(true);
    setMessage(null);
    try {
      await clinicAdminService.updateRates(clinicId, rates);
      setMessage({ type: 'success', text: '✅ Rates updated and pushed live to all patients!' });
      setEditingRate(null);
    } catch (err) {
      setMessage({ type: 'error', text: '❌ ' + (err.response?.data?.error || 'Failed to update rates') });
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

  const removeRate = (idx) => {
    setRates((prev) => prev.filter((_, i) => i !== idx));
  };

  return (
    <Layout>
      {/* Header */}
      <div className="bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-600 text-white px-4 py-6 sm:px-6 sm:py-8 md:px-10 md:py-10">
        <p className="text-violet-200 text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-1">Clinic Admin</p>
        <h1 className="text-lg sm:text-2xl md:text-3xl font-extrabold leading-tight">Live Rate Chart 📋</h1>
        <p className="text-violet-100 text-xs sm:text-sm mt-1">Updates are pushed live to patients via Socket.io</p>
      </div>

      <div className="p-3 sm:p-5 md:p-8 max-w-7xl mx-auto space-y-4 sm:space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4">
          {[
            { label: 'Total Treatments', value: rates.length, icon: '💊', color: 'text-violet-600' },
            { label: 'Categories', value: [...new Set(rates.map((r) => r.category))].length, icon: '📂', color: 'text-blue-600' },
            { label: 'Min Price', value: rates.length ? '₹' + Math.min(...rates.map((r) => Number(r.price_min))) : '—', icon: '💰', color: 'text-green-600' },
            { label: 'Max Price', value: rates.length ? '₹' + Math.max(...rates.map((r) => Number(r.price_max || r.price_min))) : '—', icon: '📈', color: 'text-amber-600' },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-5 shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-1 sm:mb-2">
                <span className="text-lg sm:text-2xl">{s.icon}</span>
                <span className={`text-lg sm:text-xl font-extrabold ${s.color}`}>{s.value}</span>
              </div>
              <p className="text-[10px] sm:text-xs text-slate-500 font-medium">{s.label}</p>
            </div>
          ))}
        </div>

        {message && (
          <div className={`p-3 sm:p-4 rounded-xl text-sm font-medium flex justify-between items-center ${
            message.type === 'success' ? 'bg-green-50 border border-green-200 text-green-700' : 'bg-red-50 border border-red-200 text-red-600'
          }`}>
            <span>{message.text}</span>
            <button onClick={() => setMessage(null)} className="font-extrabold cursor-pointer border-none bg-transparent hover:opacity-75">×</button>
          </div>
        )}

        {/* Rate Chart Table */}
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-4 py-3 sm:px-6 sm:py-5 border-b border-slate-100 flex items-center justify-between flex-wrap gap-3">
            <div>
              <h2 className="text-sm sm:text-lg font-bold text-slate-900">Treatment Pricing</h2>
              <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5">{rates.length} treatments configured</p>
            </div>
            <div className="flex gap-2">
              <button onClick={addRate} className="px-3 sm:px-4 py-2 rounded-lg bg-violet-50 text-violet-600 text-xs sm:text-sm font-semibold cursor-pointer border-none hover:bg-violet-100 transition-colors">
                + Add Treatment
              </button>
              <button
                onClick={handleSaveRates}
                disabled={saveLoading}
                className="px-3 sm:px-4 py-2 rounded-lg bg-gradient-to-r from-violet-600 to-purple-600 text-white text-xs sm:text-sm font-semibold cursor-pointer border-none shadow-sm hover:shadow-md disabled:opacity-50 transition-all"
              >
                {saveLoading ? 'Saving...' : '🚀 Push Live'}
              </button>
            </div>
          </div>

          {loading ? (
            <div className="p-10 text-center">
              <div className="inline-block w-8 h-8 border-2 border-violet-200 border-t-violet-600 rounded-full animate-spin"></div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                    <th className="px-4 sm:px-6 py-3 text-left font-semibold">Treatment</th>
                    <th className="px-4 sm:px-6 py-3 text-left font-semibold">Category</th>
                    <th className="px-4 sm:px-6 py-3 text-left font-semibold">Min (₹)</th>
                    <th className="px-4 sm:px-6 py-3 text-left font-semibold">Max (₹)</th>
                    <th className="px-4 sm:px-6 py-3 text-left font-semibold">Range?</th>
                    <th className="px-4 sm:px-6 py-3 text-left font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {rates.map((rate, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 sm:px-6 py-3">
                        {editingRate === idx ? (
                          <input value={rate.treatment_name} onChange={(e) => updateRate(idx, 'treatment_name', e.target.value)} className="w-full px-2 py-1 rounded border border-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-violet-500" />
                        ) : (
                          <span className="font-medium text-slate-800">{rate.treatment_name || '—'}</span>
                        )}
                      </td>
                      <td className="px-4 sm:px-6 py-3">
                        {editingRate === idx ? (
                          <select value={rate.category} onChange={(e) => updateRate(idx, 'category', e.target.value)} className="px-2 py-1 rounded border border-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-violet-500 cursor-pointer">
                            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                          </select>
                        ) : (
                          <span className="text-slate-600">{rate.category}</span>
                        )}
                      </td>
                      <td className="px-4 sm:px-6 py-3">
                        {editingRate === idx ? (
                          <input type="number" value={rate.price_min} onChange={(e) => updateRate(idx, 'price_min', e.target.value)} className="w-20 sm:w-24 px-2 py-1 rounded border border-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-violet-500" />
                        ) : (
                          <span className="font-semibold text-green-700">₹{rate.price_min}</span>
                        )}
                      </td>
                      <td className="px-4 sm:px-6 py-3">
                        {editingRate === idx ? (
                          <input type="number" value={rate.price_max} onChange={(e) => updateRate(idx, 'price_max', e.target.value)} className="w-20 sm:w-24 px-2 py-1 rounded border border-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-violet-500" />
                        ) : (
                          <span className="font-semibold text-slate-700">₹{rate.price_max}</span>
                        )}
                      </td>
                      <td className="px-4 sm:px-6 py-3">
                        <input type="checkbox" checked={rate.is_range} onChange={(e) => updateRate(idx, 'is_range', e.target.checked)} className="w-4 h-4 accent-violet-600 cursor-pointer" />
                      </td>
                      <td className="px-4 sm:px-6 py-3">
                        <div className="flex gap-1.5">
                          <button
                            onClick={() => setEditingRate(editingRate === idx ? null : idx)}
                            className="px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer border-none transition-colors bg-slate-100 text-slate-600 hover:bg-slate-200"
                          >
                            {editingRate === idx ? 'Done' : 'Edit'}
                          </button>
                          <button
                            onClick={() => removeRate(idx)}
                            className="px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer border-none transition-colors bg-red-50 text-red-600 hover:bg-red-100"
                          >
                            ✕
                          </button>
                        </div>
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
    </Layout>
  );
}
