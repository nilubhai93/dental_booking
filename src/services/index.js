import API from './api';

export const authService = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
  getProfile: () => API.get('/auth/me'),
};

export const clinicService = {
  search: (params) => API.get('/clinics', { params }),
  getById: (id) => API.get(`/clinics/${id}`),
  getRates: (id) => API.get(`/clinics/${id}/rates`),
  updateRates: (id, rates) => API.put(`/clinics/${id}/rates`, { rates }),
};

// Clinic Admin specific services
export const clinicAdminService = {
  // Profile
  getProfile: (clinicId) => API.get(`/clinics/${clinicId}`),
  updateProfile: (clinicId, data) => API.put(`/clinics/${clinicId}/profile`, data),

  // Rate Charts
  getRates: (clinicId) => API.get(`/clinics/${clinicId}/rates`),
  updateRates: (clinicId, rates) => API.put(`/clinics/${clinicId}/rates`, { rates }),

  // Doctor Management
  getDoctors: (clinicId) => API.get(`/clinics/${clinicId}/doctors`),
  addDoctor: (clinicId, data) => API.post(`/clinics/${clinicId}/doctors`, data),
  updateDoctor: (clinicId, doctorId, data) => API.put(`/clinics/${clinicId}/doctors/${doctorId}`, data),
  deleteDoctor: (clinicId, doctorId) => API.delete(`/clinics/${clinicId}/doctors/${doctorId}`),

  // Booking Reports
  getBookings: (clinicId, params) => API.get(`/clinics/${clinicId}/bookings`, { params }),
};

export const appointmentService = {
  book: (data) => API.post('/appointments', data),
  getAll: (params) => API.get('/appointments', { params }),
  update: (id, data) => API.put(`/appointments/${id}`, data),
  updateStatus: (id, status) => API.put(`/appointments/${id}/status`, { status }),
  bookUrgent: (data) => API.post('/appointments/urgent', data),
};

export const pathologyService = {
  getCenters: () => API.get('/pathology/centers'),
  bookTest: (data) => API.post('/pathology/book', data),
  getBookings: () => API.get('/pathology/bookings'),
  updateBooking: (id, data) => API.put(`/pathology/bookings/${id}`, data),
  uploadReport: (id, report_url) => API.post(`/pathology/bookings/${id}/report`, { report_url }),
};

export const onlineVisitService = {
  getDoctors: () => API.get('/online-visit/doctors'),
  createSession: (data) => API.post('/online-visit/session', data),
  getSessions: () => API.get('/online-visit/sessions/my-sessions'),
  getToken: (id) => API.get(`/online-visit/session/${id}/token`),
  submitPrescription: (id, prescription) =>
    API.post(`/online-visit/session/${id}/prescription`, { prescription }),
};

export const reviewService = {
  create: (data) => API.post('/reviews', data),
  getUserReviews: () => API.get('/reviews/my-reviews'),
};
