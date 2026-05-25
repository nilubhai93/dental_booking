import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const emergencyTypes = [
  { name: 'Severe Toothache', description: 'Intense, throbbing pain that keeps you awake', icon: '🦷', severity: 'High' },
  { name: 'Knocked-Out Tooth', description: 'Adult tooth completely knocked out of socket', icon: '💥', severity: 'Critical' },
  { name: 'Broken/Chipped Tooth', description: 'Significant break causing pain or sharp edges', icon: '⚡', severity: 'Medium' },
  { name: 'Swelling/Abscess', description: 'Facial swelling or pimple-like bump on gums', icon: '😷', severity: 'High' },
  { name: 'Lost Crown/Filling', description: 'Restoration fell out, causing sensitivity', icon: '👑', severity: 'Medium' },
  { name: 'Bleeding Gums', description: 'Uncontrollable bleeding after extraction or injury', icon: '🩸', severity: 'Critical' },
];

const mockEmergencyClinics = [
  {
    id: 1, name: 'City 24/7 Dental Trauma Center', address: 'Park Street, Kolkata',
    distance: '2.1 km', rating: 4.8, reviewCount: 312, hours: '24/7 Open',
    isOpenNow: true, waitingTime: '15 mins', phone: '+91 98765 43210'
  },
  {
    id: 2, name: 'SmileSafe Emergency Care', address: 'Salt Lake, Kolkata',
    distance: '4.5 km', rating: 4.6, reviewCount: 189, hours: '8 AM – 11 PM',
    isOpenNow: true, waitingTime: '30 mins', phone: '+91 87654 32109'
  },
  {
    id: 3, name: 'Metro Dental Night Clinic', address: 'Ballygunge, Kolkata',
    distance: '5.8 km', rating: 4.7, reviewCount: 245, hours: '6 PM – 6 AM',
    isOpenNow: false, waitingTime: '--', phone: '+91 76543 21098'
  },
];

export default function UrgentCare() {
  const [locStatus, setLocStatus] = useState('idle'); // idle, detecting, ready, error
  const [showClinics, setShowClinics] = useState(false);

  const detectLocation = () => {
    setLocStatus('detecting');
    setTimeout(() => {
      setLocStatus('ready');
      setShowClinics(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-rose-500 to-red-500 pt-20 pb-6 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-20 w-80 h-80 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-10 w-96 h-96 bg-red-300 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-5xl mx-auto relative z-10 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-red-500/20 border border-red-400/30 text-red-100 text-[10px] font-bold uppercase tracking-wider mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse"></span>
            24/7 Emergency Service
          </div>
          <h1 className="text-xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
            Need <span className="text-red-100">Urgent Dental Care?</span>
          </h1>
          <p className="text-red-50 text-xs sm:text-sm max-w-lg mx-auto">
            Find the nearest emergency dental clinics open right now. Don't wait in pain—get immediate help.
          </p>

          <div className="max-w-sm mx-auto mt-4">
            <button
              onClick={detectLocation}
              disabled={locStatus === 'detecting'}
              className="w-full h-12 flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-red-700 font-bold text-sm rounded-xl shadow-lg transition-all cursor-pointer border-none"
            >
              {locStatus === 'detecting' ? (
                <>
                  <div className="w-5 h-5 border-2 border-red-200 border-t-red-700 rounded-full animate-spin"></div>
                  Locating you...
                </>
              ) : (
                <>
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                  Find Nearest Emergency Clinic
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-12">
        
        {/* Results Section */}
        {showClinics && (
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-xl font-extrabold text-slate-900 mb-5 flex items-center gap-2">
              <span className="w-8 h-8 bg-red-100 text-red-600 rounded-lg flex items-center justify-center text-sm">📍</span>
              Nearby Emergency Clinics
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {mockEmergencyClinics.map(clinic => (
                <div key={clinic.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-shadow p-5">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 bg-red-50 text-red-600 rounded-xl flex items-center justify-center text-lg font-bold">
                        H
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900">{clinic.name}</h3>
                        <p className="text-xs text-slate-500">{clinic.distance} away</p>
                      </div>
                    </div>
                    {clinic.isOpenNow ? (
                      <span className="px-2.5 py-1 bg-green-50 text-green-700 text-[10px] font-bold uppercase rounded-full border border-green-100 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Open Now
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold uppercase rounded-full border border-slate-200">
                        Closed
                      </span>
                    )}
                  </div>
                  
                  <div className="space-y-2 mt-4 text-sm">
                    <div className="flex items-center justify-between text-slate-600">
                      <span className="flex items-center gap-2">⏱️ Est. Wait Time</span>
                      <span className="font-bold text-slate-900">{clinic.waitingTime}</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-600">
                      <span className="flex items-center gap-2">📞 Contact</span>
                      <span className="font-semibold text-slate-900">{clinic.phone}</span>
                    </div>
                  </div>

                  <div className="mt-5">
                    <Link
                      to="/login"
                      className="block w-full py-2.5 bg-red-600 hover:bg-red-700 text-white text-center font-bold text-sm rounded-xl transition-all shadow-md shadow-red-200"
                    >
                      Book Urgent Visit
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Common Emergencies */}
        <section>
          <h2 className="text-xl font-extrabold text-slate-900 mb-5 flex items-center gap-2">
            <span className="w-8 h-8 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center text-sm">⚠️</span>
            Common Dental Emergencies
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {emergencyTypes.map(type => (
              <div key={type.name} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
                <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-2xl shrink-0">
                  {type.icon}
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                    {type.name}
                    {type.severity === 'Critical' && (
                      <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" title="Critical"></span>
                    )}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">{type.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* First Aid Info */}
        <section className="bg-blue-50 border border-blue-100 rounded-3xl p-6 sm:p-8">
          <div className="max-w-3xl">
            <h2 className="text-lg font-extrabold text-blue-900 mb-3 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              Quick First Aid Tips Before You Arrive
            </h2>
            <ul className="space-y-3 text-sm text-blue-800">
              <li className="flex items-start gap-2">
                <span className="mt-0.5 font-bold">•</span>
                <strong>Knocked-Out Tooth:</strong> Handle by the crown (top), not the root. Rinse gently if dirty. Try to place it back in the socket, or keep it in a glass of milk until you reach the clinic.
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 font-bold">•</span>
                <strong>Severe Toothache:</strong> Rinse your mouth with warm water. Use dental floss to remove any lodged food. Do not put aspirin directly on the gums.
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 font-bold">•</span>
                <strong>Swelling:</strong> Apply a cold compress to the outside of your cheek to reduce swelling and pain.
              </li>
            </ul>
          </div>
        </section>

      </div>
    </div>
  );
}
