import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { clinicService } from '../services';

export default function CompareRates() {
  const navigate = useNavigate();
  const [clinics, setClinics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTreatment, setSelectedTreatment] = useState('Consultation');
  const [userLocation, setUserLocation] = useState(null);

  // Fallback location
  const defaultLat = 22.5726;
  const defaultLng = 88.3639;

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        (err) => {
          console.warn("Geolocation failed, using fallback", err);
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
  }, [userLocation]);

  const fetchClinics = async () => {
    try {
      const res = await clinicService.search({ 
        radius: 50,
        lat: userLocation.lat,
        lng: userLocation.lng
      });
      setClinics(res.data.clinics || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Get all unique treatments across all clinics
  const uniqueTreatments = Array.from(new Set(
    clinics.flatMap(c => c.rateCharts?.map(r => r.treatment_name) || [])
  )).sort();

  // If the selected treatment is not in the list, default to the first one available
  useEffect(() => {
    if (uniqueTreatments.length > 0 && !uniqueTreatments.includes(selectedTreatment)) {
      setSelectedTreatment(uniqueTreatments[0]);
    }
  }, [uniqueTreatments, selectedTreatment]);

  // Filter clinics that offer the selected treatment and map to a flat array
  let comparisonData = clinics
    .map(c => {
      const rate = c.rateCharts?.find(r => r.treatment_name === selectedTreatment);
      if (!rate) return null;
      return {
        clinic_id: c.clinic_id,
        name: c.name,
        rating: c.rating,
        distance: c.distance,
        price_min: Number(rate.price_min),
        price_max: Number(rate.price_max),
        is_range: rate.is_range,
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.price_min - b.price_min); // Sort lowest price first

  const lowestPrice = comparisonData.length > 0 ? comparisonData[0].price_min : null;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 pt-20 pb-10 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-20 w-96 h-96 bg-blue-300 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-5xl mx-auto relative z-10 text-center space-y-3">
          <h1 className="text-xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Compare <span className="text-blue-200">Treatment Prices</span>
          </h1>
          <p className="text-blue-100 text-xs sm:text-sm max-w-lg mx-auto">
            Select a treatment to instantly compare live rates across top-rated clinics in your area and find the best price.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6 -mt-6 relative z-20">
        
        {/* Treatment Selector */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-4 justify-center">
          <label className="font-bold text-slate-700 whitespace-nowrap">I need pricing for:</label>
          <select
            value={selectedTreatment}
            onChange={(e) => setSelectedTreatment(e.target.value)}
            className="w-full sm:w-auto min-w-[250px] px-4 py-3 rounded-xl border-2 border-indigo-100 bg-indigo-50/50 text-indigo-900 font-bold focus:outline-none focus:border-indigo-500 cursor-pointer"
          >
            {uniqueTreatments.map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
            {uniqueTreatments.length === 0 && <option>Loading treatments...</option>}
          </select>
        </div>

        {/* Results Table */}
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block w-8 h-8 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
          </div>
        ) : comparisonData.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <div className="text-4xl mb-3">🏥</div>
            <h3 className="text-lg font-bold text-slate-800">No rates available</h3>
            <p className="text-slate-500 text-sm">We couldn't find any clinics publishing live rates for this treatment.</p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 text-left text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-100">
                    <th className="px-6 py-4">Clinic Name</th>
                    <th className="px-6 py-4">Rating</th>
                    <th className="px-6 py-4">Distance</th>
                    <th className="px-6 py-4 text-right">Price (₹)</th>
                    <th className="px-6 py-4 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {comparisonData.map((data, idx) => {
                    const isBestPrice = data.price_min === lowestPrice;
                    return (
                      <tr key={data.clinic_id} className={`hover:bg-indigo-50/30 transition-colors ${isBestPrice ? 'bg-green-50/30' : ''}`}>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-800">{data.name}</span>
                            {isBestPrice && (
                              <span className="px-2 py-0.5 bg-green-100 text-green-700 text-[10px] font-extrabold uppercase rounded-full border border-green-200 shadow-sm">
                                🏷️ Best Price
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-1 font-semibold text-slate-700">
                            <span className="text-amber-500">★</span> {Number(data.rating).toFixed(1)}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-slate-500 font-medium">
                          {data.distance ? data.distance.toFixed(1) + ' km' : 'Nearby'}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <span className={`font-extrabold text-lg ${isBestPrice ? 'text-green-600' : 'text-slate-800'}`}>
                            {data.is_range ? (
                              `₹${data.price_min.toLocaleString()} – ₹${data.price_max.toLocaleString()}`
                            ) : (
                              `₹${data.price_min.toLocaleString()}`
                            )}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <button
                            onClick={() => navigate('/patient/book-urgent')}
                            className={`px-4 py-2 text-xs font-bold rounded-lg cursor-pointer transition-all border-none ${
                              isBestPrice 
                                ? 'bg-green-600 hover:bg-green-700 text-white shadow-md' 
                                : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-700'
                            }`}
                          >
                            Book Now
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
