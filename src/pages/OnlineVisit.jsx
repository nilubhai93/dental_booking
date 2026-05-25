import React, { useState } from 'react';

const specializations = [
  'General Dentistry', 'Orthodontics', 'Cosmetic Dentistry', 'Oral Surgery',
  'Pediatric Dentistry', 'Endodontics', 'Periodontist', 'Prosthodontist',
];

const useCases = [
  { icon: '🦷', title: 'Tooth Pain Assessment', desc: 'Initial assessment for tooth pain or sensitivity' },
  { icon: '📋', title: 'Second Opinion', desc: 'Get expert opinion on treatment plans or X-ray reports' },
  { icon: '🔄', title: 'Post-Treatment Follow-up', desc: 'Check-in after extraction, RCT, implants, etc.' },
  { icon: '💊', title: 'Prescription Renewal', desc: 'Renew prescriptions for ongoing dental conditions' },
  { icon: '👶', title: 'Pediatric Guidance', desc: 'Dental hygiene guidance for children (for parents)' },
  { icon: '🩺', title: 'X-Ray Review', desc: 'Share X-ray images for remote professional review' },
];

const mockDoctors = [
  {
    id: 1, name: 'Dr. Ananya Sharma', specialization: 'General Dentist',
    experience: 12, rating: 4.9, reviewCount: 156, fee: 399,
    nextSlot: 'Today, 3:30 PM', avatar: 'A', languages: ['English', 'Hindi', 'Bengali'],
  },
  {
    id: 2, name: 'Dr. Rajesh Banerjee', specialization: 'Orthodontist',
    experience: 18, rating: 4.8, reviewCount: 203, fee: 599,
    nextSlot: 'Today, 5:00 PM', avatar: 'R', languages: ['English', 'Hindi'],
  },
  {
    id: 3, name: 'Dr. Priya Das', specialization: 'Pediatric Dentist',
    experience: 8, rating: 4.7, reviewCount: 89, fee: 349,
    nextSlot: 'Tomorrow, 10:00 AM', avatar: 'P', languages: ['English', 'Bengali'],
  },
  {
    id: 4, name: 'Dr. Vikram Sen', specialization: 'Endodontist',
    experience: 15, rating: 4.6, reviewCount: 124, fee: 499,
    nextSlot: 'Today, 6:30 PM', avatar: 'V', languages: ['English', 'Hindi'],
  },
];

export default function OnlineVisit() {
  const [filterSpec, setFilterSpec] = useState('All');
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const filtered = filterSpec === 'All'
    ? mockDoctors
    : mockDoctors.filter(d => d.specialization.includes(filterSpec));

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-500 pt-20 pb-6 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-5 left-20 w-80 h-80 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-10 w-96 h-96 bg-violet-300 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-5xl mx-auto relative z-10 text-center space-y-3">
          <h1 className="text-xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
            Consult a Dentist <span className="text-violet-100">Online</span>
          </h1>
          <p className="text-violet-50 text-xs sm:text-sm max-w-lg mx-auto">
            Get instant medical advice, second opinions, and e-prescriptions from certified dental professionals via video call.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-12">

        {/* How It Works */}
        <section className="max-w-4xl mx-auto">
          <h2 className="text-xl font-extrabold text-slate-900 text-center mb-8">How It Works</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { step: '1', title: 'Select a Specialist', desc: 'Browse verified dentists by specialization, availability, and ratings.', icon: '👨‍⚕️' },
              { step: '2', title: 'Pay & Book Slot', desc: 'Secure online payment to confirm your video consultation slot.', icon: '💳' },
              { step: '3', title: 'Join Video Call', desc: 'Connect via browser or phone. Get diagnosis, prescriptions, and follow-up options.', icon: '📹' },
            ].map((item) => (
              <div key={item.step} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm text-center relative hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4">
                  {item.icon}
                </div>
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-7 h-7 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-xs shadow-md">
                  {item.step}
                </div>
                <h3 className="font-bold text-slate-800 mt-1">{item.title}</h3>
                <p className="text-sm text-slate-500 mt-2">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Use Cases */}
        <section>
          <h2 className="text-xl font-extrabold text-slate-900 mb-5 flex items-center gap-2">
            <span className="w-8 h-8 bg-violet-100 text-violet-600 rounded-lg flex items-center justify-center text-sm">💡</span>
            When to Book an Online Visit
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {useCases.map((uc) => (
              <div key={uc.title} className="bg-white rounded-xl p-5 border border-slate-200 hover:border-violet-200 hover:shadow-sm transition-all flex items-start gap-4">
                <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-xl shrink-0">{uc.icon}</div>
                <div>
                  <h4 className="font-bold text-sm text-slate-800">{uc.title}</h4>
                  <p className="text-xs text-slate-500 mt-1">{uc.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Browse Doctors */}
        <section>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-5">
            <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <span className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center text-sm">🩺</span>
              Available Dentists for Online Consultation
            </h2>
          </div>

          {/* Specialization Filter */}
          <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-hide mb-4">
            <button
              onClick={() => setFilterSpec('All')}
              className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap cursor-pointer border transition-all shrink-0 ${
                filterSpec === 'All' ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300'
              }`}
            >All</button>
            {specializations.map(spec => (
              <button
                key={spec}
                onClick={() => setFilterSpec(spec)}
                className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap cursor-pointer border transition-all shrink-0 ${
                  filterSpec === spec ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300'
                }`}
              >{spec}</button>
            ))}
          </div>

          {/* Doctor Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filtered.map((doc) => (
              <div key={doc.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-shadow p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center font-bold text-xl shrink-0">
                    {doc.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-extrabold text-slate-900">{doc.name}</h3>
                    <p className="text-sm text-indigo-600 font-semibold">{doc.specialization}</p>
                    <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
                      <span>{doc.experience} yrs exp</span>
                      <span className="flex items-center gap-1 text-amber-500">
                        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                        <span className="font-bold text-slate-700">{doc.rating}</span>
                        <span className="text-slate-400">({doc.reviewCount})</span>
                      </span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-lg font-extrabold text-slate-900">₹{doc.fee}</p>
                    <p className="text-[10px] text-slate-400 uppercase font-bold">per session</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-3">
                  {doc.languages.map(l => (
                    <span key={l} className="px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-bold rounded-md">{l}</span>
                  ))}
                </div>

                <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-1.5 text-xs">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    <span className="text-green-600 font-semibold">Next: {doc.nextSlot}</span>
                  </div>
                  <button
                    onClick={() => setSelectedDoctor(doc)}
                    className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer border-none"
                  >
                    Book Consultation
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Features Grid */}
        <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
          <h2 className="text-xl font-extrabold text-slate-900 mb-6 text-center">What's Included in Every Session</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { icon: '📹', label: 'HD Video Call', desc: 'Crystal-clear video consultation' },
              { icon: '💬', label: 'In-call Chat', desc: 'Text chat during session' },
              { icon: '📷', label: 'Photo Upload', desc: 'Share images for review' },
              { icon: '📄', label: 'E-Prescription', desc: 'Digital prescription issued' },
              { icon: '🖥️', label: 'Screen Share', desc: 'Share X-rays & reports' },
              { icon: '📧', label: 'Summary Email', desc: 'Post-consult summary sent' },
              { icon: '⭐', label: 'Rate & Review', desc: 'Share your experience' },
              { icon: '🔄', label: 'Follow-up', desc: 'Book in-person visit' },
            ].map(f => (
              <div key={f.label} className="text-center p-4 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="text-2xl mb-2">{f.icon}</div>
                <h4 className="font-bold text-sm text-slate-800">{f.label}</h4>
                <p className="text-[11px] text-slate-500 mt-1">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Booking Confirmation Modal */}
      {selectedDoctor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-xl border border-slate-100 p-6 space-y-5">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <h3 className="font-bold text-lg text-slate-900">Confirm Booking</h3>
              <button onClick={() => setSelectedDoctor(null)} className="text-slate-400 hover:text-slate-600 border-none bg-transparent cursor-pointer font-extrabold text-lg">×</button>
            </div>

            <div className="flex items-center gap-4 p-4 bg-indigo-50 rounded-xl">
              <div className="w-12 h-12 bg-indigo-200 text-indigo-700 rounded-full flex items-center justify-center font-bold text-lg">{selectedDoctor.avatar}</div>
              <div>
                <h4 className="font-bold text-slate-800">{selectedDoctor.name}</h4>
                <p className="text-sm text-indigo-600">{selectedDoctor.specialization}</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between p-3 bg-slate-50 rounded-lg">
                <span className="text-sm text-slate-600">Next Available Slot</span>
                <span className="text-sm font-bold text-slate-800">{selectedDoctor.nextSlot}</span>
              </div>
              <div className="flex justify-between p-3 bg-slate-50 rounded-lg">
                <span className="text-sm text-slate-600">Consultation Fee</span>
                <span className="text-sm font-bold text-slate-800">₹{selectedDoctor.fee}</span>
              </div>
              <div className="flex justify-between p-3 bg-slate-50 rounded-lg">
                <span className="text-sm text-slate-600">Duration</span>
                <span className="text-sm font-bold text-slate-800">15–30 minutes</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Describe Your Concern</label>
              <textarea
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm resize-none"
                rows="3"
                placeholder="Brief description of your dental issue..."
              ></textarea>
            </div>

            <button className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-indigo-200 transition-all cursor-pointer border-none flex items-center justify-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
              Pay ₹{selectedDoctor.fee} & Book Slot
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
