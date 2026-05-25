import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { clinicService } from '../services';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
let DefaultIcon = L.icon({ iconUrl: icon, shadowUrl: iconShadow, iconAnchor: [12, 41] });
L.Marker.prototype.options.icon = DefaultIcon;

export default function ClinicDetails() {
  const { clinicId } = useParams();
  const navigate = useNavigate();
  const [clinic, setClinic] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchClinic();
  }, [clinicId]);

  const fetchClinic = async () => {
    setLoading(true);
    try {
      const res = await clinicService.getById(clinicId);
      setClinic(res.data.clinic);
      setReviews(res.data.reviews || []);
    } catch (err) {
      console.error('Failed to load clinic:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-10 h-10 border-2 border-teal-200 border-t-teal-600 rounded-full animate-spin"></div>
          <p className="text-slate-500 mt-3 text-sm font-medium">Loading clinic details...</p>
        </div>
      </div>
    );
  }

  if (!clinic) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">🏥</div>
          <h2 className="text-xl font-extrabold text-slate-800">Clinic Not Found</h2>
          <p className="text-slate-500 text-sm mt-1">The clinic you're looking for doesn't exist.</p>
          <button onClick={() => navigate('/search')} className="mt-4 px-5 py-2.5 bg-teal-600 text-white font-bold text-sm rounded-xl cursor-pointer border-none hover:bg-teal-700">
            ← Back to Search
          </button>
        </div>
      </div>
    );
  }

  const lat = parseFloat(clinic.latitude);
  const lng = parseFloat(clinic.longitude);
  const hasCoords = !isNaN(lat) && !isNaN(lng);

  const tabs = [
    { key: 'overview', label: 'Overview', icon: '🏥' },
    { key: 'doctors', label: `Doctors (${clinic.doctors?.length || 0})`, icon: '👨‍⚕️' },
    { key: 'rates', label: `Rate Chart (${clinic.rateCharts?.length || 0})`, icon: '💰' },
    { key: 'location', label: 'Location & Map', icon: '📍' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-teal-600 to-emerald-600 pt-20 pb-8 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-20 w-96 h-96 bg-teal-300 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-5xl mx-auto relative z-10">
          <button onClick={() => navigate('/search')} className="text-teal-100 hover:text-white text-xs font-semibold mb-3 flex items-center gap-1 cursor-pointer bg-transparent border-none">
            ← Back to Search
          </button>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-3xl sm:text-4xl shrink-0 border border-white/30">
              🏥
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-3xl font-extrabold text-white">{clinic.name}</h1>
                {clinic.is_verified && (
                  <span className="px-2 py-0.5 bg-white/20 text-white text-[10px] font-bold uppercase rounded-full border border-white/30">✓ Verified</span>
                )}
              </div>
              <p className="text-teal-100 text-xs sm:text-sm mt-1">📍 {clinic.address}</p>
              <div className="flex flex-wrap items-center gap-4 mt-2 text-xs text-teal-50">
                {clinic.phone && <span>📞 {clinic.phone}</span>}
                {clinic.rating > 0 && <span>⭐ {Number(clinic.rating).toFixed(1)} Rating</span>}
                {clinic.hours && <span>🕐 {clinic.hours}</span>}
              </div>
            </div>
            <button
              onClick={() => setActiveTab('doctors')}
              className="px-5 py-3 bg-white text-teal-700 font-bold text-sm rounded-xl shadow-lg cursor-pointer border-none hover:bg-teal-50 transition-all shrink-0"
            >
              📅 Book Appointment
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 -mt-4 relative z-20">
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-1.5 flex gap-1 overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap cursor-pointer border-none transition-all ${
                activeTab === tab.key
                  ? 'bg-teal-600 text-white shadow-md'
                  : 'bg-transparent text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span>{tab.icon}</span> {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6">

        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Description */}
            {clinic.description && (
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">About This Clinic</h3>
                <p className="text-slate-700 text-sm leading-relaxed">{clinic.description}</p>
              </div>
            )}

            {/* Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Doctors', value: clinic.doctors?.length || 0, icon: '👨‍⚕️', color: 'bg-blue-50 text-blue-600' },
                { label: 'Treatments', value: clinic.rateCharts?.length || 0, icon: '🦷', color: 'bg-teal-50 text-teal-600' },
                { label: 'Rating', value: clinic.rating > 0 ? Number(clinic.rating).toFixed(1) : 'N/A', icon: '⭐', color: 'bg-amber-50 text-amber-600' },
                { label: 'Reviews', value: reviews.length, icon: '💬', color: 'bg-purple-50 text-purple-600' },
              ].map(stat => (
                <div key={stat.label} className={`${stat.color} rounded-2xl p-4 text-center`}>
                  <div className="text-2xl mb-1">{stat.icon}</div>
                  <div className="text-xl font-extrabold">{stat.value}</div>
                  <div className="text-xs font-semibold opacity-75">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Top Doctors Preview */}
            {clinic.doctors?.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Our Dentists</h3>
                  <button onClick={() => setActiveTab('doctors')} className="text-xs text-teal-600 font-bold cursor-pointer bg-transparent border-none hover:underline">View All →</button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {clinic.doctors.slice(0, 4).map(doc => (
                    <div key={doc.doctor_id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                      <div className="w-10 h-10 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center font-bold text-sm">
                        {doc.name?.[0] || 'D'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-sm text-slate-800 truncate">Dr. {doc.name}</p>
                        <p className="text-xs text-slate-500">{doc.specialization} · {doc.experience_years} yrs</p>
                      </div>
                      {doc.available_for_online && (
                        <span className="px-2 py-0.5 bg-green-50 text-green-600 text-[10px] font-bold rounded-full border border-green-100">Online</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* DOCTORS TAB */}
        {activeTab === 'doctors' && (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="px-6 py-5 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-800">All Doctors at {clinic.name}</h3>
              <p className="text-xs text-slate-400 mt-1">{clinic.doctors?.length || 0} dentists available</p>
            </div>
            {clinic.doctors?.length > 0 ? (
              <div className="divide-y divide-slate-50">
                {clinic.doctors.map(doc => (
                  <div key={doc.doctor_id} className="p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 hover:bg-slate-50/50 transition-colors">
                    <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-emerald-500 text-white rounded-2xl flex items-center justify-center font-extrabold text-xl shrink-0">
                      {doc.name?.[0] || 'D'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-extrabold text-base text-slate-800">Dr. {doc.name}</h4>
                      <p className="text-sm text-slate-500 mt-0.5">{doc.specialization}</p>
                      <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-slate-500">
                        <span>🎓 {doc.experience_years} years experience</span>
                        {doc.available_for_online && <span className="text-green-600 font-bold">🟢 Available for Online Consult</span>}
                        {doc.online_fees && <span>💰 Online Fee: ₹{doc.online_fees}</span>}
                      </div>
                    </div>
                    <button
                      onClick={() => navigate(`/book-appointment/${doc.doctor_id}`, { 
                        state: { 
                          clinicId: clinic.clinic_id, 
                          clinicName: clinic.name,
                          doctorName: `Dr. ${doc.name}`,
                          doctorSpec: doc.specialization
                        } 
                      })}
                      className="px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer border-none transition-all shrink-0"
                    >
                      📅 Book with Dr. {doc.name?.split(' ')[0]}
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-16 text-center">
                <div className="text-4xl mb-3">👨‍⚕️</div>
                <h3 className="text-base font-bold text-slate-700">No doctors listed yet</h3>
                <p className="text-xs text-slate-500 mt-1">This clinic hasn't added their dentists yet.</p>
              </div>
            )}
          </div>
        )}

        {/* RATE CHART TAB */}
        {activeTab === 'rates' && (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="px-6 py-5 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-800">Live Treatment Rate Chart</h3>
              <p className="text-xs text-slate-400 mt-1">Prices are updated in real-time by the clinic</p>
            </div>
            {clinic.rateCharts?.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50 text-left text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-100">
                      <th className="px-6 py-4">Treatment</th>
                      <th className="px-6 py-4">Category</th>
                      <th className="px-6 py-4 text-right">Price (₹)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {clinic.rateCharts.map((rate, idx) => (
                      <tr key={idx} className="hover:bg-teal-50/30 transition-colors">
                        <td className="px-6 py-4 font-semibold text-slate-800">{rate.treatment_name}</td>
                        <td className="px-6 py-4">
                          <span className="px-2 py-0.5 bg-slate-100 text-slate-600 text-xs font-semibold rounded-lg capitalize">{rate.category}</span>
                        </td>
                        <td className="px-6 py-4 text-right font-extrabold text-teal-600 text-base">
                          {rate.is_range
                            ? `₹${Number(rate.price_min).toLocaleString()} – ₹${Number(rate.price_max).toLocaleString()}`
                            : `₹${Number(rate.price_min).toLocaleString()}`
                          }
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-16 text-center">
                <div className="text-4xl mb-3">💰</div>
                <h3 className="text-base font-bold text-slate-700">No rates published yet</h3>
                <p className="text-xs text-slate-500 mt-1">This clinic hasn't published their treatment prices yet.</p>
              </div>
            )}
          </div>
        )}

        {/* LOCATION TAB */}
        {activeTab === 'location' && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Clinic Location</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div className="bg-slate-50 rounded-xl p-4">
                  <p className="text-xs font-bold text-slate-500 uppercase mb-1">Full Address</p>
                  <p className="text-sm font-medium text-slate-800">{clinic.address}</p>
                </div>
                <div className="bg-slate-50 rounded-xl p-4">
                  <p className="text-xs font-bold text-slate-500 uppercase mb-1">Contact</p>
                  <p className="text-sm font-medium text-slate-800">📞 {clinic.phone || 'N/A'}</p>
                  {clinic.hours && <p className="text-xs text-slate-500 mt-1">🕐 {clinic.hours}</p>}
                </div>
              </div>
              {hasCoords && (
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-teal-50 rounded-xl p-3 flex items-center justify-between">
                    <span className="text-xs font-bold text-teal-700 uppercase">Latitude</span>
                    <span className="text-sm font-semibold text-teal-800">{lat.toFixed(6)}</span>
                  </div>
                  <div className="bg-teal-50 rounded-xl p-3 flex items-center justify-between">
                    <span className="text-xs font-bold text-teal-700 uppercase">Longitude</span>
                    <span className="text-sm font-semibold text-teal-800">{lng.toFixed(6)}</span>
                  </div>
                </div>
              )}
            </div>

            {hasCoords && (
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="h-[350px] w-full relative z-0">
                  <MapContainer center={[lat, lng]} zoom={15} style={{ height: '100%', width: '100%' }}>
                    <TileLayer
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
                    />
                    <Marker position={[lat, lng]} />
                  </MapContainer>
                </div>
                <div className="px-6 py-3 border-t border-slate-100 flex justify-between items-center">
                  <p className="text-xs text-slate-500">📍 {clinic.name} — {clinic.address}</p>
                  <a
                    href={`https://www.google.com/maps?q=${lat},${lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-teal-600 font-bold hover:underline"
                  >
                    Open in Google Maps →
                  </a>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
