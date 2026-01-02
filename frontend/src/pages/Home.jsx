import Container from "react-bootstrap/esm/Container"
import { useUser } from "../context/user/useUser";
import Button from "react-bootstrap/esm/Button";
import { Link } from "react-router-dom";

const Home = () => {
  const {user} = useUser();

  return (
    <Container>
      <div className="mt-5">
        <h1>Home Page</h1>
        <p className="fw-bold" style={{ fontSize: '1.5rem' }}>Welcome back, <span className="fw-normal">{user?.username}</span></p>
        <Button as={Link} className="fw-bold mt-3" to={'/user/change-password/'} variant="success">Change Password</Button>
      </div>
    </Container>
  )
}

export default Home