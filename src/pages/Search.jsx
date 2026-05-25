import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { clinicService } from '../services';

const treatmentCategories = [
  { name: 'All', icon: '🦷' },
  { name: 'General Dentistry', icon: '🩺' },
  { name: 'Orthodontics', icon: '😁' },
  { name: 'Cosmetic Dentistry', icon: '✨' },
  { name: 'Oral Surgery', icon: '🔧' },
  { name: 'Pediatric Dentistry', icon: '👶' },
  { name: 'Endodontics', icon: '💉' },
];
const radiusOptions = ['5 km', '10 km', '25 km', '50 km'];
const sortOptions = ['distance', 'rating', 'price_low'];

export default function Search() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [radius, setRadius] = useState('10 km');
  const [sortBy, setSortBy] = useState('distance');
  const [expandedClinic, setExpandedClinic] = useState(null);
  const [clinics, setClinics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userLocation, setUserLocation] = useState(null);

  // Fallback location: Kolkata (as per user example)
  const defaultLat = 22.5726;
  const defaultLng = 88.3639;

  useEffect(() => {
    // Try to get user's location on mount
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({ lat: position.coords.latitude, lng: position.coords.longitude });
        },
        (error) => {
          console.warn("Geolocation denied or failed. Using fallback location.", error);
          setUserLocation({ lat: defaultLat, lng: defaultLng });
        }
      );
    } else {
      setUserLocation({ lat: defaultLat, lng: defaultLng });
    }
  }, []);

  useEffect(() => {
    if (userLocation) {
      fetchClinics();
    }
  }, [radius, sortBy, activeCategory, query, userLocation]);

  const fetchClinics = async () => {
    setLoading(true);
    try {
      const res = await clinicService.search({
        lat: userLocation?.lat || defaultLat,
        lng: userLocation?.lng || defaultLng,
        radius: parseInt(radius),
        sort_by: sortBy,
      });
      let fetchedClinics = res.data.clinics || [];

      // Simple frontend filtering for search text and category since backend search is basic right now
      if (query) {
        fetchedClinics = fetchedClinics.filter(c => c.name.toLowerCase().includes(query.toLowerCase()));
      }
      if (activeCategory !== 'All') {
        fetchedClinics = fetchedClinics.filter(c => c.rateCharts?.some(r => r.category === activeCategory));
      }
      
      setClinics(fetchedClinics);
    } catch (err) {
      console.error('Failed to fetch clinics:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Search Header */}
      <div className="bg-gradient-to-r from-teal-500 to-emerald-500 pt-20 pb-6 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-20 w-96 h-96 bg-teal-300 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-5xl mx-auto relative z-10 text-center space-y-3">
          <h1 className="text-xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
            Find the Best <span className="text-teal-100">Dental Clinics</span> Near You
          </h1>
          <p className="text-teal-50 text-xs sm:text-sm max-w-lg mx-auto">
            Compare live treatment rates, read reviews, and book instantly — all from one place.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto bg-white/95 backdrop-blur-md p-1.5 rounded-2xl shadow-xl flex flex-col sm:flex-row gap-2 mt-4">
            <div className="flex-1 relative">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search clinic, doctor, or treatment..."
                className="w-full h-12 pl-12 pr-4 rounded-xl border-none bg-transparent focus:outline-none text-slate-800 placeholder-slate-400 text-sm"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={radius}
                onChange={(e) => setRadius(e.target.value)}
                className="h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:border-teal-500 text-sm font-medium text-slate-700 cursor-pointer min-w-[110px]"
              >
                {radiusOptions.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
              <button className="h-12 px-6 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl shadow-md transition-all cursor-pointer border-none text-sm">
                Search
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">

        {/* Treatment Category Filter Chips */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {treatmentCategories.map(cat => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(cat.name)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold whitespace-nowrap cursor-pointer border transition-all shrink-0 ${
                activeCategory === cat.name
                  ? 'bg-teal-600 text-white border-teal-600 shadow-md shadow-teal-200'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-teal-300 hover:text-teal-700'
              }`}
            >
              <span>{cat.icon}</span>
              {cat.name}
            </button>
          ))}
        </div>

        {/* Sort & Results Count */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <p className="text-sm text-slate-500">
            <span className="font-bold text-slate-800">{clinics.length} clinics</span> found within <span className="font-semibold text-teal-600">{radius}</span>
          </p>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-400 uppercase">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700 cursor-pointer focus:outline-none focus:border-teal-500"
            >
              {sortOptions.map(s => <option key={s} value={s}>{s === 'price_low' ? 'Price (Low)' : s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
            </select>
          </div>
        </div>

        {/* Clinic Cards */}
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block w-8 h-8 border-2 border-teal-200 border-t-teal-600 rounded-full animate-spin"></div>
            <p className="text-slate-500 mt-2 text-sm font-medium">Searching for best clinics...</p>
          </div>
        ) : clinics.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <div className="text-4xl mb-3">🦷</div>
            <h3 className="text-lg font-bold text-slate-800">No clinics found</h3>
            <p className="text-slate-500 text-sm">Try expanding your search radius or changing the category.</p>
          </div>
        ) : (
          <div className="space-y-5">
            {clinics.map((clinic) => (
              <div key={clinic.clinic_id} className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-shadow overflow-hidden">
              {/* Clinic Header Row */}
              <div className="p-5 sm:p-6 flex flex-col sm:flex-row gap-5">
                {/* Avatar */}
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center text-3xl sm:text-4xl shrink-0 border border-teal-100">
                  🏥
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-extrabold text-lg text-slate-900">{clinic.name}</h3>
                        {clinic.is_verified && (
                          <span className="px-2 py-0.5 bg-blue-50 text-blue-600 text-[10px] font-bold uppercase rounded-full border border-blue-100">✓ Verified</span>
                        )}
                        {/* Example indicator if needed */}
                        {clinic.rateCharts?.length > 0 && (
                          <span className="px-2 py-0.5 bg-green-50 text-green-600 text-[10px] font-bold uppercase rounded-full border border-green-100">🏷️ Live Rates</span>
                        )}
                      </div>
                      <p className="text-sm text-slate-500 mt-1">{clinic.address}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="flex items-center gap-1 text-amber-500">
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                        <span className="font-bold text-sm text-slate-800">{Number(clinic.rating).toFixed(1)}</span>
                        <span className="text-xs text-slate-400">({clinic.reviews || 0})</span>
                      </div>
                      <p className="text-xs text-teal-600 font-semibold mt-1">📍 {clinic.distance ? clinic.distance.toFixed(1) + ' km' : 'Nearby'}</p>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {clinic.doctors?.slice(0, 3).map(d => (
                      <span key={d.doctor_id} className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded-lg">Dr. {d.name}</span>
                    ))}
                    {(clinic.doctors?.length || 0) > 3 && (
                      <span className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded-lg">+{clinic.doctors.length - 3} more</span>
                    )}
                  </div>

                  {/* Meta Row */}
                  <div className="flex flex-wrap items-center gap-4 mt-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1">📞 {clinic.phone || 'N/A'}</span>
                    <span className="flex items-center gap-1">👨‍⚕️ {clinic.doctors?.length || 0} Doctors</span>
                  </div>
                </div>
              </div>

              {/* Rate Chart Toggle */}
              <div className="border-t border-slate-100">
                <button
                  onClick={() => setExpandedClinic(expandedClinic === clinic.clinic_id ? null : clinic.clinic_id)}
                  className="w-full flex items-center justify-between px-6 py-3.5 text-sm font-bold text-teal-600 hover:bg-teal-50/50 transition-colors cursor-pointer border-none bg-transparent"
                >
                  <span className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
                    View Live Rate Chart ({clinic.rateCharts?.length || 0} treatments)
                  </span>
                  <svg className={`w-4 h-4 transition-transform ${expandedClinic === clinic.clinic_id ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </button>

                {expandedClinic === clinic.clinic_id && (
                  <div className="px-6 pb-5">
                    {clinic.rateCharts?.length > 0 ? (
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-left text-xs font-bold text-slate-400 uppercase border-b border-slate-100">
                            <th className="pb-2.5 pr-4">Treatment</th>
                            <th className="pb-2.5 text-right">Price (₹)</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                          {clinic.rateCharts.map((r, idx) => (
                            <tr key={idx} className="hover:bg-slate-50/50">
                              <td className="py-3 pr-4 font-medium text-slate-700">{r.treatment_name}</td>
                              <td className="py-3 text-right font-bold text-slate-800">
                                {r.is_range ? (
                                  <span>₹{Number(r.price_min).toLocaleString()} – ₹{Number(r.price_max).toLocaleString()}</span>
                                ) : (
                                  <span>₹{Number(r.price_min).toLocaleString()}</span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    ) : (
                      <p className="text-sm text-slate-500 py-3 text-center">No rate chart published yet.</p>
                    )}
                    <div className="flex gap-3 mt-4">
                      <button onClick={() => navigate(`/clinics/${clinic.clinic_id}`)} className="flex-1 py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm rounded-xl shadow-md transition-all cursor-pointer border-none">
                        Book Appointment
                      </button>
                      <button onClick={() => navigate(`/clinics/${clinic.clinic_id}`)} className="px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm rounded-xl transition-all cursor-pointer border-none">
                        View Clinic
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
      </div>
    </div>
  );
}
