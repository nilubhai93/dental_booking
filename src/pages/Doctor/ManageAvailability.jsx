import React, { useState } from 'react';
import Layout from '../../components/Layout';

export default function ManageAvailability() {
  const [schedule, setSchedule] = useState({
    monday: { active: true, start: '09:00', end: '17:00' },
    tuesday: { active: true, start: '09:00', end: '17:00' },
    wednesday: { active: true, start: '09:00', end: '17:00' },
    thursday: { active: true, start: '09:00', end: '17:00' },
    friday: { active: true, start: '09:00', end: '13:00' },
    saturday: { active: false, start: '10:00', end: '14:00' },
    sunday: { active: false, start: '00:00', end: '00:00' },
  });

  const toggleDay = (day) => {
    setSchedule({
      ...schedule,
      [day]: { ...schedule[day], active: !schedule[day].active }
    });
  };

  return (
    <Layout>
      <div className="min-h-screen bg-slate-50 pb-12">
        <div className="bg-white border-b border-slate-200 px-6 py-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold text-slate-800">Manage Availability</h1>
            <p className="mt-1 text-slate-500 text-sm">Set your weekly working hours and breaks.</p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-6 py-8">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h2 className="text-lg font-bold text-slate-800">Weekly Schedule</h2>
              <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer border-none shadow-sm shadow-blue-200">
                Save Changes
              </button>
            </div>
            
            <div className="p-6 space-y-4">
              {Object.entries(schedule).map(([day, data]) => (
                <div key={day} className={`flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border transition-all ${data.active ? 'border-blue-100 bg-blue-50/30' : 'border-slate-100 bg-slate-50/50'}`}>
                  
                  <div className="flex items-center gap-3 mb-3 sm:mb-0 w-40">
                    <button 
                      onClick={() => toggleDay(day)}
                      className={`w-10 h-6 rounded-full relative cursor-pointer border-none transition-colors ${data.active ? 'bg-blue-600' : 'bg-slate-300'}`}
                    >
                      <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${data.active ? 'left-5' : 'left-1'}`}></div>
                    </button>
                    <span className={`font-semibold capitalize ${data.active ? 'text-slate-800' : 'text-slate-400'}`}>{day}</span>
                  </div>

                  <div className="flex items-center gap-3 flex-1">
                    {data.active ? (
                      <>
                        <div className="flex flex-col flex-1 max-w-[140px]">
                          <label className="text-[10px] uppercase font-bold text-slate-400 mb-1">Start Time</label>
                          <input type="time" defaultValue={data.start} className="px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-white" />
                        </div>
                        <span className="text-slate-400 font-bold mt-5">-</span>
                        <div className="flex flex-col flex-1 max-w-[140px]">
                          <label className="text-[10px] uppercase font-bold text-slate-400 mb-1">End Time</label>
                          <input type="time" defaultValue={data.end} className="px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-white" />
                        </div>
                      </>
                    ) : (
                      <p className="text-sm font-medium text-slate-400 italic">Not available on this day</p>
                    )}
                  </div>

                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
