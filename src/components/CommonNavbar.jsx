import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../store/AuthContext';

// Clinic admin sidebar items
const clinicAdminMenu = [
  {
    path: '/clinic-admin/overview',
    label: 'Overview',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    path: '/clinic-admin/clinic-profile',
    label: 'Clinic Profile',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    path: '/clinic-admin/rate-charts',
    label: 'Rate Charts',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    path: '/clinic-admin/doctors',
    label: 'Doctor Management',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    path: '/clinic-admin/bookings',
    label: 'Booking Reports',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
];

// Doctor sidebar items
const doctorMenu = [
  {
    path: '/doctor/dashboard',
    label: 'Dashboard & Appointments',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    )
  },
  {
    path: '/doctor/availability',
    label: 'Manage Availability',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  },
  {
    path: '/doctor/online-visits',
    label: 'Online Visits',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    )
  },
  {
    path: '/doctor/patient-records',
    label: 'Notes & Prescriptions',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    )
  },
];

// Patient sidebar items
const patientMenu = [
  {
    path: '/patient/overview',
    label: 'Overview',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    )
  },
  {
    path: '/patient/appointments',
    label: 'Booked Appointment',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    )
  },
  {
    path: '/patient/book-urgent',
    label: 'Booked Urgent Care',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    )
  },
  {
    path: '/patient/booked-pathology',
    label: 'Booked Lab Tests',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    )
  },
  {
    path: '/patient/online-visit',
    label: 'Online Consult',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    )
  },
  {
    path: '/patient/history',
    label: 'History & Records',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    )
  },
];

export default function CommonNavbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [mobileLogoutOpen, setMobileLogoutOpen] = useState(false);
  const dropdownRef = useRef(null);

  const isClinicAdmin = user?.role === 'clinic_admin';
  const isDoctor = user?.role === 'doctor';
  const isPatient = user?.role === 'patient';
  const isEmployee = isClinicAdmin || isDoctor;

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProfileMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
    setProfileMenuOpen(false);
  };

  // Drawer content rendered via portal so it escapes the sticky nav
  const drawerPortal = createPortal(
    <>
      {/* Backdrop */}
      {menuOpen && (
        <div
          className="global-mobile-backdrop"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}

      {/* Sidebar Drawer */}
      <div className={`global-mobile-drawer ${menuOpen ? 'open' : ''}`}>
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100" style={{ background: '#ffffff' }}>
          <Link to="/" className="global-logo" onClick={() => setMenuOpen(false)}>
            <div className="global-logo-box" style={{ width: 32, height: 32, fontSize: '14px' }}>D</div>
            <span className="global-logo-text" style={{ fontSize: '16px' }}>
              Dental<span>Book</span>
            </span>
          </Link>
          <button
            onClick={() => setMenuOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer border-none bg-transparent"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-1" style={{ background: '#ffffff' }}>
          {isClinicAdmin ? (
            <>
              <p className="text-[10px] font-bold text-violet-600 uppercase tracking-widest px-3 pt-2 pb-3">
                Clinic Admin
              </p>
              {clinicAdminMenu.map((item) => {
                const isActive = location.pathname.includes(item.path);
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all no-underline ${isActive
                        ? 'bg-violet-50 text-violet-600 shadow-sm'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    style={{ textDecoration: 'none' }}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </>
          ) : isDoctor ? (
            <>
              <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest px-3 pt-2 pb-3">
                Doctor Portal
              </p>
              {doctorMenu.map((item) => {
                const isActive = location.pathname.includes(item.path);
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all no-underline ${isActive
                        ? 'bg-blue-50 text-blue-600 shadow-sm'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    style={{ textDecoration: 'none' }}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </>
          ) : isPatient ? (
            <>
              <p className="text-[10px] font-bold text-teal-600 uppercase tracking-widest px-3 pt-2 pb-3">
                Patient Portal
              </p>
              {patientMenu.map((item) => {
                const isActive = location.pathname.includes(item.path);
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all no-underline ${isActive
                        ? 'bg-teal-50 text-teal-600 shadow-sm'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    style={{ textDecoration: 'none' }}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </>
          ) : (
            <>
              <NavLink
                to="/search"
                className={({ isActive }) => `global-mobile-link${isActive ? ' active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                Find Clinics
              </NavLink>
              <NavLink
                to="/compare-rates"
                className={({ isActive }) => `global-mobile-link${isActive ? ' active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                Compare Rates
              </NavLink>
              <NavLink
                to="/pathology"
                className={({ isActive }) => `global-mobile-link${isActive ? ' active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                Lab Tests
              </NavLink>
              <NavLink
                to="/online-visit"
                className={({ isActive }) => `global-mobile-link${isActive ? ' active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                Online Consult
              </NavLink>
              <NavLink
                to="/urgent-care"
                className={({ isActive }) => `global-mobile-link${isActive ? ' active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                Urgent Care
              </NavLink>
            </>
          )}

        </div>

        {/* Drawer Footer */}
        <div className="p-4 border-t border-slate-100 bg-white space-y-3">
          {user ? (
            <>
              {mobileLogoutOpen && (
                <button
                  onClick={handleLogout}
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-red-50 text-red-600 text-sm font-bold cursor-pointer border border-red-100 hover:bg-red-100 transition-all animate-in fade-in slide-in-from-bottom-2 duration-200"
                  style={{ fontFamily: 'inherit' }}
                >
                  <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  Logout
                </button>
              )}

              {/* User Card */}
              <div
                onClick={() => setMobileLogoutOpen(!mobileLogoutOpen)}
                className={`flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-2xl cursor-pointer border ${mobileLogoutOpen ? 'border-red-200' : 'border-slate-100 hover:border-slate-200'} transition-all`}
              >
                <div className={`w-10 h-10 rounded-full ${isClinicAdmin ? 'bg-violet-600' : isDoctor ? 'bg-blue-600' : 'bg-teal-600'} text-white flex items-center justify-center font-bold text-lg select-none`}>
                  {user.name ? user.name[0].toUpperCase() : 'U'}
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className="text-sm font-bold text-slate-800 truncate">{user.name}</p>
                  <p className={`text-xs ${isClinicAdmin ? 'text-violet-600' : isDoctor ? 'text-blue-600' : 'text-teal-600'} capitalize font-medium`}>
                    {user.role.replace('_', ' ')}
                  </p>
                </div>
                <div className={`text-slate-400 transition-transform ${mobileLogoutOpen ? 'rotate-180 text-red-500' : ''}`}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-2">
              <Link to="/login" className="global-mobile-btn-login" onClick={() => setMenuOpen(false)}>
                Login
              </Link>
              <Link to="/register" className="global-mobile-btn-signup" onClick={() => setMenuOpen(false)}>
                Sign Up
              </Link>
            </div>
          )}
          <p className="text-[10px] text-slate-400 font-medium text-center pt-2">Dental Book v1.0.0</p>
        </div>
      </div>
    </>,
    document.body
  );

  return (
    <>
      <nav className="global-nav">
        <div className="global-nav-inner">
          {/* Logo */}
          <Link to="/" className="global-logo" onClick={() => setMenuOpen(false)}>
            <div className="global-logo-box">D</div>
            <span className="global-logo-text">
              Dental<span>Book</span>
            </span>
          </Link>

          {/* Desktop Links — hide patient links for employees */}
          <div className="global-links">
            {!isEmployee && (
              <>
                <NavLink to="/search" className={({ isActive }) => `global-link${isActive ? ' active' : ''}`}>
                  Find Clinics
                </NavLink>
                <NavLink to="/compare-rates" className={({ isActive }) => `global-link${isActive ? ' active' : ''}`}>
                  Compare Rates
                </NavLink>
                <NavLink to="/pathology" className={({ isActive }) => `global-link${isActive ? ' active' : ''}`}>
                  Lab Tests
                </NavLink>
                <NavLink to="/online-visit" className={({ isActive }) => `global-link${isActive ? ' active' : ''}`}>
                  Online Consult
                </NavLink>
                <NavLink to="/urgent-care" className={({ isActive }) => `global-link${isActive ? ' active' : ''}`}>
                  Urgent Care
                </NavLink>
              </>
            )}

            <div className="global-divider"></div>

            {user ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200/80 transition duration-200 cursor-pointer"
                >
                  <div className={`w-8 h-8 rounded-full ${isClinicAdmin ? 'bg-violet-600' : isDoctor ? 'bg-blue-600' : 'bg-teal-600'} text-white flex items-center justify-center font-bold text-sm shadow-sm select-none`}>
                    {user.name ? user.name[0].toUpperCase() : 'U'}
                  </div>
                  <span className="text-sm font-semibold text-slate-700 hidden lg:inline select-none">
                    {user.name.split(' ')[0]}
                  </span>
                  <svg
                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${profileMenuOpen ? 'rotate-180' : ''}`}
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {profileMenuOpen && (
                  <div className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-xl border border-slate-100 py-1.5 z-[300] animate-fade-in">
                    <div className="px-4 py-2.5 border-b border-slate-100">
                      <p className="text-sm font-bold text-slate-800 truncate">{user.name}</p>
                      <p className={`text-[11px] ${isClinicAdmin ? 'text-violet-600' : isDoctor ? 'text-blue-600' : 'text-teal-600'} capitalize font-semibold tracking-wider`}>
                        {user.role.replace('_', ' ')}
                      </p>
                    </div>
                    <Link to="/dashboard" onClick={() => setProfileMenuOpen(false)} className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition">
                      Dashboard
                    </Link>
                    <button onClick={handleLogout} className="w-full text-left block px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition cursor-pointer">
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link to="/login" className="global-btn-login">Login</Link>
                <Link to="/register" className="global-btn-signup">Sign Up</Link>
              </>
            )}
          </div>

          {/* Hamburger Mobile Toggle */}
          <button
            className="global-mobile-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {menuOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Drawer rendered via portal — outside sticky nav */}
      {drawerPortal}
    </>
  );
}
