import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import api from "../api";
import { useUser } from "../context/user/useUser";
import Container from "react-bootstrap/esm/Container";
import LoadingSpinner from "./Loading";

const ProtectedRoute = ({ children }) => {
  const [isAuthorized, setIsAuthorized] = useState(null);
  const location = useLocation();
  const { setUser } = useUser();

  useEffect(() => {
    checkAuth().catch(() => setIsAuthorized(false))
  }, [location.pathname]);

  const checkAuth = async () => {
    try {
      const res = await api.get("/user/check-auth/");
      setUser(res?.data?.data);
      setIsAuthorized(true);
    } catch {
      setUser(null);
      setIsAuthorized(false);
    }
  };

  if (isAuthorized === null) {
    return (
      <Container className="d-flex flex-column justify-content-center align-items-center" style={{ height: '70vh' }}>
        <LoadingSpinner />
      </Container>
    )
  }
  if (location.pathname === '/login' || location.pathname === '/register') {
    return isAuthorized ? <Navigate to="/" /> : children;
  }
  return isAuthorized ? children : <Navigate to={`/login?next=${location.pathname}`} replace />;
}

export default ProtectedRoute