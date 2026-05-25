import { useState, useEffect } from 'react';
import { useAuth } from '../../store/AuthContext';
import Layout from '../../components/Layout';
import { clinicAdminService } from '../../services';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix leaflet default icon issue in React
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

function LocationMarker({ position, setPosition }) {
  useMapEvents({
    click(e) {
      setPosition({ lat: e.latlng.lat, lng: e.latlng.lng });
    },
  });

  return position === null ? null : (
    <Marker position={position}></Marker>
  );
}

export default function ClinicProfile() {
  const { user } = useAuth();
  const clinicId = 1;

  const [clinic, setClinic] = useState(null);
  const [form, setForm] = useState({ name: '', address: '', phone: '', latitude: '', longitude: '', description: '', hours: '', images: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    setLoading(true);
    try {
      const res = await clinicAdminService.getProfile(clinicId);
      const c = res.data.clinic;
      setClinic(c);
      setForm({
        name: c.name || '',
        address: c.address || '',
        phone: c.phone || '',
        latitude: c.latitude || '',
        longitude: c.longitude || '',
        description: c.description || '',
        hours: c.hours || '',
        images: Array.isArray(c.images) ? c.images.join(', ') : (c.images || ''),
      });
    } catch (e) {
      console.error('Error loading clinic profile', e);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      const payload = {
        ...form,
        images: form.images ? form.images.split(',').map(url => url.trim()) : [],
      };
      await clinicAdminService.updateProfile(clinicId, payload);
      setMessage({ type: 'success', text: 'Clinic profile updated successfully!' });
      loadProfile();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.error || 'Failed to update profile.' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Layout>
      {/* Header */}
      <div className="bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-600 text-white px-4 py-6 sm:px-6 sm:py-8 md:px-10 md:py-10">
        <p className="text-violet-200 text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-1">Clinic Admin</p>
        <h1 className="text-lg sm:text-2xl md:text-3xl font-extrabold leading-tight">Clinic Profile 🏥</h1>
        <p className="text-violet-100 text-xs sm:text-sm mt-1">Manage your clinic details and contact information</p>
      </div>

      <div className="p-3 sm:p-5 md:p-8 max-w-4xl mx-auto space-y-4 sm:space-y-6">
        {message && (
          <div className={`p-3 sm:p-4 rounded-xl text-sm font-medium flex justify-between items-center ${
            message.type === 'success'
              ? 'bg-green-50 border border-green-200 text-green-700'
              : 'bg-red-50 border border-red-200 text-red-600'
          }`}>
            <span>{message.text}</span>
            <button onClick={() => setMessage(null)} className="font-extrabold cursor-pointer border-none bg-transparent hover:opacity-75">×</button>
          </div>
        )}

        {loading ? (
          <div className="p-20 text-center">
            <div className="inline-block w-8 h-8 border-2 border-violet-200 border-t-violet-600 rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-900 rounded-xl sm:rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800/80 overflow-hidden">
            {/* Clinic Status Header */}
            <div className="px-4 py-3 sm:px-6 sm:py-5 border-b border-slate-50 dark:border-slate-800/60 flex items-center justify-between flex-wrap gap-2">
              <div>
                <h2 className="text-sm sm:text-lg font-bold text-slate-900">{clinic?.name || 'Clinic'}</h2>
                <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5">Clinic ID: {clinicId}</p>
              </div>
              <div className="flex items-center gap-2">
                {clinic?.is_verified ? (
                  <span className="px-2.5 py-1 rounded-full bg-green-50 text-green-700 text-[10px] sm:text-xs font-bold">✅ Verified</span>
                ) : (
                  <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 text-[10px] sm:text-xs font-bold">⏳ Pending Verification</span>
                )}
                {clinic?.rating > 0 && (
                  <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 text-[10px] sm:text-xs font-bold">⭐ {clinic.rating}</span>
                )}
              </div>
            </div>

            {/* Edit Form */}
            <form onSubmit={handleSave} className="p-4 sm:p-6 space-y-4 sm:space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Clinic Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Full Address</label>
                <textarea
                  rows="3"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
                ></textarea>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Phone Number</label>
                <input
                  type="text"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
                />
              </div>

              {/* Description and Hours */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Description</label>
                  <textarea
                    rows="3"
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    placeholder="Briefly describe your clinic..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
                  ></textarea>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Working Hours</label>
                  <textarea
                    rows="3"
                    value={form.hours}
                    onChange={(e) => setForm({ ...form, hours: e.target.value })}
                    placeholder="e.g. Mon-Sat: 9 AM - 8 PM"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
                  ></textarea>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Images (Comma separated URLs)</label>
                <input
                  type="text"
                  value={form.images}
                  onChange={(e) => setForm({ ...form, images: e.target.value })}
                  placeholder="https://image1.com/img.jpg, https://image2.com/img.jpg"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
                />
              </div>

              {/* Location Picker */}
              <div className="pt-2">
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Location Coordinates 📍</label>
                <p className="text-xs text-slate-400 mb-3">Click on the map below to pinpoint your clinic's exact location. This is used for Nearby Clinic Search.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div className="bg-slate-50 px-4 py-3 rounded-xl border border-slate-200 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500 uppercase">Lat</span>
                    <span className="font-semibold text-slate-800 text-sm">{form.latitude || 'Not set'}</span>
                  </div>
                  <div className="bg-slate-50 px-4 py-3 rounded-xl border border-slate-200 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500 uppercase">Lng</span>
                    <span className="font-semibold text-slate-800 text-sm">{form.longitude || 'Not set'}</span>
                  </div>
                </div>
                
                <div className="h-[300px] w-full rounded-2xl overflow-hidden border border-slate-200 shadow-sm relative z-0">
                  <MapContainer 
                    center={form.latitude && form.longitude ? [parseFloat(form.latitude), parseFloat(form.longitude)] : [22.5726, 88.3639]} 
                    zoom={13} 
                    style={{ height: '100%', width: '100%' }}
                  >
                    <TileLayer
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
                    />
                    <LocationMarker 
                      position={form.latitude && form.longitude ? {lat: parseFloat(form.latitude), lng: parseFloat(form.longitude)} : null}
                      setPosition={pos => setForm(prev => ({ ...prev, latitude: pos.lat.toFixed(8), longitude: pos.lng.toFixed(8) }))} 
                    />
                  </MapContainer>
                </div>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer border-none disabled:opacity-50"
              >
                {saving ? 'Saving...' : '💾 Save Profile Changes'}
              </button>
            </form>
          </div>
        )}
      </div>
    </Layout>
  );
}
