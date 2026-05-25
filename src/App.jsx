import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './store/AuthContext';
import CommonNavbar from './components/CommonNavbar';

// Public pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Search from './pages/Search';
import CompareRates from './pages/CompareRates';
import Pathology from './pages/Pathology';
import OnlineVisit from './pages/OnlineVisit';
import UrgentCare from './pages/UrgentCare';
import ClinicDetails from './pages/ClinicDetails';

// Role-based dashboards
import DoctorDashboard from './pages/Doctor/DoctorDashboard';
import PathCenterAdminDashboard from './pages/PathCenterAdmin/PathCenterAdminDashboard';
import SuperAdminDashboard from './pages/SuperAdmin/SuperAdminDashboard';

// Clinic Admin page components
import ClinicAdminOverview from './pages/ClinicAdmin/ClinicAdminOverview';
import ClinicProfile from './pages/ClinicAdmin/ClinicProfile';
import RateCharts from './pages/ClinicAdmin/RateCharts';
import DoctorManagement from './pages/ClinicAdmin/DoctorManagement';
import BookingReports from './pages/ClinicAdmin/BookingReports';

// Doctor pages
import DoctorAppointments from './pages/Doctor/DoctorAppointments';

import ManageAvailability from './pages/Doctor/ManageAvailability';
import OnlineVisits from './pages/Doctor/OnlineVisits';
import PatientRecords from './pages/Doctor/PatientRecords';

// Patient page components
import Overview from './pages/Patient/Overview';
import BookAppointment from './pages/Patient/BookAppointment';
import BookingForm from './pages/Patient/BookingForm';
import BookUrgentCare from './pages/Patient/BookUrgentCare';
import BookLabTests from './pages/Patient/BookLabTests';
import OnlineConsult from './pages/Patient/OnlineConsult';
import History from './pages/Patient/History';

// Protected Route wrapper
function ProtectedRoute({ children, allowedRoles }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="inline-block w-10 h-10 border-3 border-teal-200 border-t-teal-600 rounded-full animate-spin mb-4"></div>
          <p className="text-slate-500 text-sm font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/dashboard" replace />;

  return children;
}

// Dashboard router — redirects to the correct role-based dashboard
function DashboardRouter() {
  const { user } = useAuth();

  switch (user?.role) {
    case 'patient':
      return <Navigate to="/patient/overview" replace />;
    case 'doctor':
      return <DoctorDashboard />;
    case 'clinic_admin':
      return <Navigate to="/clinic-admin/overview" replace />;
    case 'pathology_admin':
      return <PathCenterAdminDashboard />;
    case 'super_admin':
      return <SuperAdminDashboard />;
    default:
      return <Navigate to="/login" replace />;
  }
}

function AppRoutes() {
  const { user } = useAuth();
  const location = useLocation();
  const hideNavbarPaths = ['/login', '/register'];
  const shouldShowNavbar = !hideNavbarPaths.includes(location.pathname);

  return (
    <>
      {shouldShowNavbar && <CommonNavbar />}
      <Routes>
        {/* Public */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <Login />} />
        <Route path="/register" element={user ? <Navigate to="/dashboard" replace /> : <Register />} />
        <Route path="/search" element={<Search />} />
        <Route path="/compare-rates" element={<CompareRates />} />
        <Route path="/pathology" element={<Pathology />} />
        <Route path="/online-visit" element={<OnlineVisit />} />
        <Route path="/urgent-care" element={<UrgentCare />} />
        <Route path="/clinics/:clinicId" element={<ClinicDetails />} />

        {/* Role-aware dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardRouter />
            </ProtectedRoute>
          }
        />

        {/* Patient routes */}
        <Route
          path="/patient/overview"
          element={
            <ProtectedRoute allowedRoles={['patient']}>
              <Overview />
            </ProtectedRoute>
          }
        />
        <Route
          path="/book-appointment/:doctorId"
          element={
            <ProtectedRoute allowedRoles={['patient']}>
              <BookingForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/patient/appointments"
          element={
            <ProtectedRoute allowedRoles={['patient']}>
              <BookAppointment />
            </ProtectedRoute>
          }
        />
        <Route
          path="/patient/book-urgent"
          element={
            <ProtectedRoute allowedRoles={['patient']}>
              <BookUrgentCare />
            </ProtectedRoute>
          }
        />
        <Route
          path="/patient/booked-pathology"
          element={
            <ProtectedRoute allowedRoles={['patient']}>
              <BookLabTests />
            </ProtectedRoute>
          }
        />
        <Route
          path="/patient/online-visit"
          element={
            <ProtectedRoute allowedRoles={['patient']}>
              <OnlineConsult />
            </ProtectedRoute>
          }
        />
        <Route
          path="/patient/history"
          element={
            <ProtectedRoute allowedRoles={['patient']}>
              <History />
            </ProtectedRoute>
          }
        />

        {/* --- DOCTOR ROUTES --- */}
        <Route path="/doctor/dashboard" element={
          <ProtectedRoute allowedRoles={['doctor']}>
            <DoctorDashboard />
          </ProtectedRoute>
        } />
        <Route path="/doctor/appointments" element={
          <ProtectedRoute allowedRoles={['doctor']}>
            <DoctorAppointments />
          </ProtectedRoute>
        } />
        <Route path="/doctor/availability" element={
          <ProtectedRoute allowedRoles={['doctor']}>
            <ManageAvailability />
          </ProtectedRoute>
        } />
        <Route path="/doctor/online-visits" element={
          <ProtectedRoute allowedRoles={['doctor']}>
            <OnlineVisits />
          </ProtectedRoute>
        } />
        <Route path="/doctor/patient-records" element={
          <ProtectedRoute allowedRoles={['doctor']}>
            <PatientRecords />
          </ProtectedRoute>
        } />

        {/* Clinic Admin routes */}
        <Route
          path="/clinic-admin/overview"
          element={
            <ProtectedRoute allowedRoles={['clinic_admin']}>
              <ClinicAdminOverview />
            </ProtectedRoute>
          }
        />
        <Route
          path="/clinic-admin/clinic-profile"
          element={
            <ProtectedRoute allowedRoles={['clinic_admin']}>
              <ClinicProfile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/clinic-admin/rate-charts"
          element={
            <ProtectedRoute allowedRoles={['clinic_admin']}>
              <RateCharts />
            </ProtectedRoute>
          }
        />
        <Route
          path="/clinic-admin/doctors"
          element={
            <ProtectedRoute allowedRoles={['clinic_admin']}>
              <DoctorManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/clinic-admin/bookings"
          element={
            <ProtectedRoute allowedRoles={['clinic_admin']}>
              <BookingReports />
            </ProtectedRoute>
          }
        />

        {/* 404 */}
        <Route path="*" element={<PlaceholderPage title="Page Not Found" icon="🔗" desc="The page you're looking for doesn't exist." />} />
      </Routes>
    </>
  );
}

// Temporary placeholder for pages not yet built
function PlaceholderPage({ title, icon, desc }) {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-slate-50">
      <div className="text-center max-w-md px-4">
        <div className="text-6xl mb-4 animate-float">{icon}</div>
        <h1 className="text-2xl font-extrabold text-slate-900 mb-2">{title}</h1>
        <p className="text-slate-500 mb-6">{desc}</p>
        <p className="text-xs text-slate-400">This page will be built in upcoming phases.</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router basename="/dental_booking">
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}
