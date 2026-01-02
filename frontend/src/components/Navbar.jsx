import { useState } from 'react';
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';
import Button from 'react-bootstrap/Button';
import { useUser } from '../context/user/useUser';

function MainNavbar() {
  const [loadingLogout, setLoadingLogout] = useState(false);
  const navigate = useNavigate();
  const { user } = useUser();

  const Logout = async () => {
    try {
      setLoadingLogout(true);
      const res = await api.post('/logout/');
      if (res.status === 200) {
        navigate('/login');
      }
    } catch (err) {
      console.log(err);
      alert(err);
    } finally {
      setLoadingLogout(false);
    }
    return <Navigate to="/login" />
  }
  return (
    <Navbar expand="lg" className="bg-dark">
      <Container>
        <Navbar.Brand className='text-white'><Link to={'/'} className='text-white text-decoration-none'>Django JWT Auth</Link></Navbar.Brand>
        <Navbar.Toggle />
        <div className="justify-content-end">
          {
            user ?
              <div className='d-flex gap-3 align-items-center'>
                <Navbar.Text className='d-flex align-items-center text-white gap-2'>
                  Signed in as: <span className='text-white-50'>{user?.username}</span>
                </Navbar.Text>
                <div dir='rtl' className='d-flex'>
                  <Button size='sm' onClick={() => { Logout() }} dir='ltr' variant="secondary" disabled={loadingLogout}>{loadingLogout ? 'Logging out...' : 'Logout'}</Button>
                </div>
              </div>
              :
              <div className='d-flex gap-1 align-items-center'>
                <Button size='sm' onClick={() => { navigate('/login') }} className='text-white' variant="outline">Login</Button>
                <Button size='sm' onClick={() => { navigate('/register') }} variant="primary">Register</Button>
              </div>
          }

        </div>
      </Container>
    </Navbar>
  );
}

export default MainNavbar;