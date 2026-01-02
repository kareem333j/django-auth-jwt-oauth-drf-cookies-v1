import { Routes, Route } from 'react-router-dom';
import Register from "./pages/Register";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import Home from "./pages/Home";
import ProtectedRoute from './components/ProtectedRoute';
import AuthCallback from './components/OAuthCallback';
import MainNavbar from './components/Navbar';
import UserProvider from './context/user/UserProvider';
import ChangePassword from './pages/ChangePassword';
import ForgotPasswordRequest from './pages/ForgotPasswordRequest';
import ResetPassword from './pages/ResetPassword';
import ActivateAccount from './pages/ActivateAccount';


const LogoutAndRegister = () => {
  localStorage.clear();
  return <Register />
}

function App() {
  return (
    <UserProvider>
      <MainNavbar />
      <Routes>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<ProtectedRoute><Login /></ProtectedRoute>} />
        <Route path="/register" element={<ProtectedRoute><LogoutAndRegister /></ProtectedRoute>} />
        <Route path="/user/activate/:uidb64/:token/" element={<ActivateAccount />}></Route>
        <Route path="/user/change-password" element={<ProtectedRoute><ChangePassword /></ProtectedRoute>} />

        <Route path="/auth/callback" element={<AuthCallback />} />
        <Route path="/forgot-password" element={<ForgotPasswordRequest />}></Route>
        <Route path="/reset-password/:uidb64/:token/" element={<ResetPassword />}></Route>
        <Route path="*" element={<NotFound />}></Route>
      </Routes>
    </UserProvider>
  )
}

export default App
