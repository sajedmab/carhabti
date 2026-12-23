import { Fragment, useEffect, useState } from 'react';
import { initialLang, initialMode, save, setCurrentLang } from './i18n';
import { Route, Routes, BrowserRouter } from 'react-router-dom';
import { ConfigProvider, theme as antdTheme } from 'antd';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import AdminDashboard from './pages/admin/AdminDashboard';
import CustomerDashboard from './pages/customer/CustomerDashboard';
import AddCar from './pages/admin/AddCar';
import UpdateCar from './pages/admin/UpdateCar';
import BookCar from './pages/customer/BookCar';
import MyBookings from './pages/customer/MyBookings';
import AdminBookings from './pages/admin/AdminBookings';
import Payment from './pages/customer/Payment';
import UserProfile from './pages/customer/UserProfile';
import Home from './pages/Home';
import Diagnostic from './pages/Diagnostic';
import Diagrams from './pages/Diagrams';
import Models from './pages/Models';
import Footer from './components/Footer';
import ManageUsers from './pages/admin/ManageUsers';
import Notifications from './pages/customer/Notifications';

function App() {
  const [lang, setLang] = useState(initialLang);
  const [mode, setMode] = useState(initialMode);
  const rtl = lang === 'ar';
  setCurrentLang(lang);

  useEffect(() => {
    Object.assign(document.documentElement, { lang, dir: rtl ? 'rtl' : 'ltr' });
    document.documentElement.dataset.theme = mode;
    save('lang', lang);
    save('mode', mode);
  }, [lang, mode, rtl]);

  return (
    <BrowserRouter>
      <ConfigProvider
        direction={rtl ? 'rtl' : 'ltr'}
        theme={{
          algorithm: mode === 'dark' ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
          token: {
            colorPrimary: '#14897b',
            colorBgContainer: mode === 'dark' ? '#152936' : '#ffffff',
            borderRadius: 10,
            fontFamily: 'Manrope, sans-serif',
          },
        }}
      >
        <Fragment key={lang}>
        <Navbar lang={lang} mode={mode} onLang={setLang} onMode={() => setMode(mode === 'dark' ? 'light' : 'dark')} />
        <div className="main-content">
          <Routes>
            {/* Public */}
            <Route path="/models" element={<Models />} />
            <Route path="/diagnostic" element={<Diagnostic />} />
            <Route path="/diagrams" element={<Diagrams />} />
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Admin Routes */}
            <Route path="/admin/dashboard" element={<ProtectedRoute role="ADMIN"><AdminDashboard /></ProtectedRoute>} />
            <Route path="/admin/add-car" element={<ProtectedRoute role="ADMIN"><AddCar /></ProtectedRoute>} />
            <Route path="/admin/car/:id" element={<ProtectedRoute role="ADMIN"><UpdateCar /></ProtectedRoute>} />
            <Route path="/admin/bookings" element={<ProtectedRoute role="ADMIN"><AdminBookings /></ProtectedRoute>} />
            <Route path="/admin/users" element={<ProtectedRoute role="ADMIN"><ManageUsers /></ProtectedRoute>} />

            {/* Customer Routes */}
            <Route path="/customer/dashboard" element={<ProtectedRoute role="CUSTOMER"><CustomerDashboard /></ProtectedRoute>} />
            <Route path="/customer/book/:id" element={<ProtectedRoute role="CUSTOMER"><BookCar /></ProtectedRoute>} />
            <Route path="/customer/bookings" element={<ProtectedRoute role="CUSTOMER"><MyBookings /></ProtectedRoute>} />
            <Route path="/customer/profile" element={<ProtectedRoute role="CUSTOMER"><UserProfile /></ProtectedRoute>} />
            <Route path="/customer/notifications" element={<ProtectedRoute role="CUSTOMER"><Notifications /></ProtectedRoute>} />
            <Route path="/payment" element={<ProtectedRoute role="CUSTOMER"><Payment /></ProtectedRoute>} />
          </Routes>
        </div>
        <Footer />
        </Fragment>
      </ConfigProvider>
    </BrowserRouter>
  );
}

export default App;
