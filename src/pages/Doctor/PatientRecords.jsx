import React, { useState } from 'react';
import Layout from '../../components/Layout';

export default function PatientRecords() {
  const [selectedPatient, setSelectedPatient] = useState(1);

  const patients = [
    { id: 1, name: 'Alice Smith', age: 34, lastVisit: '12 May 2026', condition: 'Root Canal Follow-up' },
    { id: 2, name: 'Michael Jones', age: 45, lastVisit: '05 May 2026', condition: 'General Checkup' },
    { id: 3, name: 'Sarah Connor', age: 29, lastVisit: '28 Apr 2026', condition: 'Teeth Whitening' },
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
        
        {/* Patients List Sidebar */}
        <div className="w-full lg:w-80 bg-white border-r border-slate-200 flex flex-col h-full shrink-0">
          <div className="p-4 border-b border-slate-100">
            <input 
              type="text" 
              placeholder="Search patients..." 
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>
          <div className="flex-1 overflow-y-auto">
            {patients.map(p => (
              <button 
                key={p.id}
                onClick={() => setSelectedPatient(p.id)}
                className={`w-full text-left p-4 border-b border-slate-50 cursor-pointer transition-colors hover:bg-slate-50 ${selectedPatient === p.id ? 'bg-blue-50/50 border-l-4 border-l-blue-600' : 'border-l-4 border-l-transparent'}`}
              >
                <h3 className="font-bold text-slate-800 text-sm">{p.name}</h3>
                <p className="text-xs text-slate-500 mt-1 flex items-center justify-between">
                  <span>{p.age} yrs</span>
                  <span>{p.lastVisit}</span>
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Patient Details & Prescription Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-4xl mx-auto space-y-6">
            
            {/* Header Info */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-start justify-between">
              <div>
                <h1 className="text-2xl font-bold text-slate-800">Alice Smith</h1>
                <p className="text-sm text-slate-500 mt-1">34 years old • Female • Blood Group: O+</p>
                <div className="mt-4 flex gap-2">
                  <span className="px-3 py-1 bg-amber-50 text-amber-600 text-xs font-bold uppercase rounded-full">Allergy: Penicillin</span>
                  <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold uppercase rounded-full">Diabetic</span>
                </div>
              </div>
              <button className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold rounded-lg transition-colors cursor-pointer border-none">
                View Full History
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Clinical Notes */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col">
                <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                  Clinical Notes
                </h2>
                <textarea 
                  className="w-full flex-1 min-h-[200px] bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none"
                  placeholder="Type examination findings, diagnosis, and treatment plan here..."
                  defaultValue="Patient reported mild pain in the lower right molar area. Examination showed signs of secondary caries under the old composite restoration. Recommended replacement of restoration."
                ></textarea>
                <button className="mt-4 w-full py-2.5 bg-blue-50 hover:bg-blue-100 text-blue-600 text-sm font-bold rounded-xl transition-colors cursor-pointer border-none">
                  Save Notes
                </button>
              </div>

              {/* E-Prescription */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                  E-Prescription
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-slate-500 uppercase mb-1.5 block">Medication</label>
                    <input type="text" placeholder="e.g. Amoxicillin 500mg" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-slate-500 uppercase mb-1.5 block">Dosage</label>
                      <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 bg-white">
                        <option>1-1-1 (TID)</option>
                        <option>1-0-1 (BID)</option>
                        <option>1-0-0 (OD)</option>
                        <option>SOS (As needed)</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-500 uppercase mb-1.5 block">Duration</label>
                      <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 bg-white">
                        <option>3 Days</option>
                        <option>5 Days</option>
                        <option>7 Days</option>
                        <option>14 Days</option>
                      </select>
                    </div>
                  </div>
                  
                  <button className="w-full py-2 border-2 border-dashed border-slate-300 text-slate-500 hover:text-slate-700 hover:border-slate-400 hover:bg-slate-50 rounded-xl text-sm font-bold transition-colors cursor-pointer bg-transparent">
                    + Add Another Medicine
                  </button>
                  
                  <div className="pt-4 border-t border-slate-100">
                    <button className="w-full py-3 bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200 text-white text-sm font-bold rounded-xl transition-colors cursor-pointer border-none flex items-center justify-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
                      Issue Prescription
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </Layout>
  );
}
