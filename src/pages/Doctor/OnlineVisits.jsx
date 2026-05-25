import React from 'react';
import Layout from '../../components/Layout';

export default function OnlineVisits() {
  const upcomingVisits = [
    { id: 1, patient: 'Alice Smith', time: '10:30 AM', duration: '30 min', type: 'Follow-up', status: 'ready' },
    { id: 2, patient: 'Michael Jones', time: '11:15 AM', duration: '15 min', type: 'Consultation', status: 'waiting' },
    { id: 3, patient: 'Sarah Connor', time: '2:00 PM', duration: '45 min', type: 'Treatment Review', status: 'upcoming' },
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
        
        {/* Main Video Area */}
        <div className="flex-1 p-6 flex flex-col">
          <div className="bg-slate-900 rounded-2xl flex-1 flex flex-col items-center justify-center relative overflow-hidden shadow-lg border border-slate-800 min-h-[400px]">
            <div className="text-center">
              <div className="w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-700">
                <svg className="w-10 h-10 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
              </div>
              <h2 className="text-xl font-bold text-white mb-2">Ready to start?</h2>
              <p className="text-slate-400 text-sm">Select a patient from the queue to begin the call.</p>
            </div>
            
            {/* Call Controls Placeholder */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-slate-800/80 backdrop-blur-md px-6 py-3 rounded-full border border-slate-700">
              <button className="w-12 h-12 rounded-full bg-slate-700 hover:bg-slate-600 flex items-center justify-center text-white transition-colors cursor-pointer border-none"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path></svg></button>
              <button className="w-12 h-12 rounded-full bg-slate-700 hover:bg-slate-600 flex items-center justify-center text-white transition-colors cursor-pointer border-none"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg></button>
              <button className="w-12 h-12 rounded-full bg-red-600 hover:bg-red-700 flex items-center justify-center text-white transition-colors cursor-pointer border-none shadow-lg"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 8l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2M5 3a2 2 0 00-2 2v1c0 8.284 6.716 15 15 15h1a2 2 0 002-2v-3.28a1 1 0 00-.684-.948l-4.493-1.498a1 1 0 00-1.21.502l-1.13 2.257a11.042 11.042 0 01-5.516-5.517l2.257-1.128a1 1 0 00.502-1.21L9.228 3.683A1 1 0 008.279 3H5z"></path></svg></button>
            </div>
          </div>
        </div>

        {/* Sidebar Queue */}
        <div className="w-full lg:w-96 bg-white border-l border-slate-200 flex flex-col h-full">
          <div className="p-5 border-b border-slate-100">
            <h2 className="text-lg font-bold text-slate-800">Today's Queue</h2>
            <p className="text-xs text-slate-500 mt-1">{upcomingVisits.length} appointments left</p>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {upcomingVisits.map((visit) => (
              <div key={visit.id} className="p-4 rounded-xl border border-slate-100 bg-slate-50 hover:bg-blue-50/50 hover:border-blue-100 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-bold text-slate-800 text-sm">{visit.patient}</h3>
                    <p className="text-xs font-medium text-slate-500 mt-0.5">{visit.type}</p>
                  </div>
                  <span className="text-xs font-bold text-slate-700 bg-white px-2 py-1 rounded-md border border-slate-200 shadow-sm">{visit.time}</span>
                </div>
                
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${visit.status === 'ready' ? 'bg-green-500 animate-pulse' : visit.status === 'waiting' ? 'bg-amber-500' : 'bg-slate-300'}`}></span>
                    <span className="text-xs font-semibold text-slate-500 capitalize">{visit.status}</span>
                  </div>
                  <button className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer border-none shadow-sm shadow-blue-200">
                    Join Call
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </Layout>
  );
}
