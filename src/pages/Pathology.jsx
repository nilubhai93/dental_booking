import React, { useState } from 'react';

const diagnosticTests = [
  { name: 'OPG X-Ray', description: 'Full mouth panoramic dental X-ray', turnaround: 'Same day', price: 800, icon: '📸' },
  { name: 'CBCT Scan', description: '3D cone beam CT for jaw/teeth analysis', turnaround: '24–48 hours', price: 3500, icon: '🧠' },
  { name: 'Dental Biopsy', description: 'Tissue sample analysis for pathology', turnaround: '3–5 days', price: 2500, icon: '🔬' },
  { name: 'Saliva Test', description: 'Bacterial culture & sensitivity testing', turnaround: '24–48 hours', price: 1200, icon: '💧' },
  { name: 'Blood Tests', description: 'Pre-surgical screening panels', turnaround: 'Same day / Next day', price: 600, icon: '🩸' },
  { name: 'Occlusal X-Ray', description: 'Upper/lower arch imaging', turnaround: 'Same day', price: 500, icon: '🦷' },
];

const mockCenters = [
  {
    id: 1, name: 'HealthCheck Dental Diagnostics', address: 'Park Circus, Kolkata',
    distance: '1.8 km', rating: 4.7, reviewCount: 98, hours: '8 AM – 9 PM',
    homeCollection: true, tests: ['OPG X-Ray', 'CBCT Scan', 'Blood Tests', 'Saliva Test'],
  },
  {
    id: 2, name: 'DentLab Pathology Center', address: 'Esplanade, Kolkata',
    distance: '3.2 km', rating: 4.5, reviewCount: 56, hours: '9 AM – 7 PM',
    homeCollection: false, tests: ['OPG X-Ray', 'CBCT Scan', 'Dental Biopsy', 'Occlusal X-Ray'],
  },
  {
    id: 3, name: 'SmileScan Diagnostics', address: 'New Town, Kolkata',
    distance: '5.4 km', rating: 4.9, reviewCount: 145, hours: '7 AM – 10 PM',
    homeCollection: true, tests: ['OPG X-Ray', 'CBCT Scan', 'Blood Tests', 'Saliva Test', 'Dental Biopsy', 'Occlusal X-Ray'],
  },
];

export default function Pathology() {
  const [searchTest, setSearchTest] = useState('');
  const [selectedTest, setSelectedTest] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingCenter, setBookingCenter] = useState(null);
  const [bookingForm, setBookingForm] = useState({ date: '', time: '', homeCollection: false, prescription: null });

  const filteredTests = diagnosticTests.filter(t =>
    t.name.toLowerCase().includes(searchTest.toLowerCase()) ||
    t.description.toLowerCase().includes(searchTest.toLowerCase())
  );

  const openBooking = (center) => {
    setBookingCenter(center);
    setShowBookingModal(true);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-500 pt-20 pb-6 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-20 w-80 h-80 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-10 w-96 h-96 bg-blue-300 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-5xl mx-auto relative z-10 text-center space-y-3">
          <h1 className="text-xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
            Book <span className="text-blue-100">Dental Lab Tests</span> & Diagnostics
          </h1>
          <p className="text-blue-50 text-xs sm:text-sm max-w-lg mx-auto">
            Find pathology centers near you. Book OPG X-rays, CBCT scans, biopsies, and more — with home collection options.
          </p>

          <div className="max-w-2xl mx-auto bg-white/95 backdrop-blur-md p-1.5 rounded-2xl shadow-xl flex gap-2 mt-4">
            <div className="flex-1 relative">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
              <input
                type="text"
                value={searchTest}
                onChange={(e) => setSearchTest(e.target.value)}
                placeholder="Search tests (OPG, CBCT, Biopsy, Blood)..."
                className="w-full h-12 pl-12 pr-4 rounded-xl border-none bg-transparent focus:outline-none text-slate-800 placeholder-slate-400 text-sm"
              />
            </div>
            <button className="h-12 px-6 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition-all cursor-pointer border-none text-sm">
              Find Labs
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">

        {/* Supported Diagnostic Tests */}
        <section>
          <h2 className="text-xl font-extrabold text-slate-900 mb-5 flex items-center gap-2">
            <span className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center text-sm">🔬</span>
            Available Diagnostic Tests
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTests.map((test) => (
              <button
                key={test.name}
                onClick={() => setSelectedTest(selectedTest === test.name ? null : test.name)}
                className={`text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                  selectedTest === test.name
                    ? 'bg-blue-50 border-blue-300 shadow-md shadow-blue-100'
                    : 'bg-white border-slate-200 hover:border-blue-200 hover:shadow-sm'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-2xl shrink-0">
                    {test.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-slate-800 text-sm">{test.name}</h3>
                    <p className="text-xs text-slate-500 mt-1">{test.description}</p>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">⏱️ {test.turnaround}</span>
                      <span className="text-sm font-bold text-slate-800">₹{test.price}</span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Pathology Centers */}
        <section>
          <h2 className="text-xl font-extrabold text-slate-900 mb-5 flex items-center gap-2">
            <span className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center text-sm">🏢</span>
            Pathology Centers Near You
          </h2>
          <div className="space-y-4">
            {mockCenters.map((center) => (
              <div key={center.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row gap-5">
                  <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center text-3xl shrink-0 border border-blue-100">
                    🧪
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 flex-wrap">
                      <div>
                        <h3 className="font-extrabold text-lg text-slate-900">{center.name}</h3>
                        <p className="text-sm text-slate-500 mt-0.5">{center.address}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="flex items-center gap-1 text-amber-500">
                          <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                          <span className="font-bold text-sm text-slate-800">{center.rating}</span>
                          <span className="text-xs text-slate-400">({center.reviewCount})</span>
                        </div>
                        <p className="text-xs text-blue-600 font-semibold mt-1">📍 {center.distance}</p>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {center.homeCollection && (
                        <span className="px-2.5 py-1 bg-green-50 text-green-700 text-xs font-bold rounded-lg border border-green-100">🏠 Home Collection</span>
                      )}
                      {center.tests.map(t => (
                        <span key={t} className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded-lg">{t}</span>
                      ))}
                    </div>

                    <div className="flex items-center gap-4 mt-4 text-xs text-slate-500">
                      <span>🕐 {center.hours}</span>
                    </div>

                    <div className="flex gap-3 mt-4">
                      <button
                        onClick={() => openBooking(center)}
                        className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-md transition-all cursor-pointer border-none"
                      >
                        Book Test
                      </button>
                      <button className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm rounded-xl transition-all cursor-pointer border-none">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Booking Modal */}
      {showBookingModal && bookingCenter && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl border border-slate-100 p-6 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <div>
                <h3 className="font-bold text-lg text-slate-900">Book Test</h3>
                <p className="text-sm text-slate-500 mt-0.5">{bookingCenter.name}</p>
              </div>
              <button onClick={() => setShowBookingModal(false)} className="text-slate-400 hover:text-slate-600 border-none bg-transparent cursor-pointer font-extrabold text-lg">×</button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Select Test</label>
                <select className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm cursor-pointer">
                  <option value="">-- Choose a test --</option>
                  {bookingCenter.tests.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Date</label>
                  <input
                    type="date"
                    value={bookingForm.date}
                    onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Time Slot</label>
                  <select
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm cursor-pointer"
                  >
                    <option>9:00 AM</option>
                    <option>10:00 AM</option>
                    <option>11:00 AM</option>
                    <option>2:00 PM</option>
                    <option>4:00 PM</option>
                    <option>6:00 PM</option>
                  </select>
                </div>
              </div>

              {bookingCenter.homeCollection && (
                <label className="flex items-center gap-3 p-4 bg-green-50 rounded-xl cursor-pointer border border-green-100">
                  <input
                    type="checkbox"
                    checked={bookingForm.homeCollection}
                    onChange={(e) => setBookingForm({ ...bookingForm, homeCollection: e.target.checked })}
                    className="w-4 h-4 accent-green-600"
                  />
                  <div>
                    <span className="text-sm font-bold text-green-800">Home Sample Collection</span>
                    <p className="text-xs text-green-600 mt-0.5">A technician will visit your home to collect samples</p>
                  </div>
                </label>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Upload Prescription (Optional)</label>
                <div className="border-2 border-dashed border-slate-200 hover:border-blue-300 rounded-xl p-6 text-center transition-colors cursor-pointer">
                  <svg className="w-8 h-8 text-slate-300 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
                  <p className="text-xs text-slate-500">Click to upload dentist's referral</p>
                  <p className="text-[10px] text-slate-400 mt-1">JPG, PNG, PDF up to 5MB</p>
                </div>
              </div>

              <button className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-blue-200 transition-all cursor-pointer border-none">
                Confirm Booking
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
