import Container from "react-bootstrap/esm/Container"
import { Link } from "react-router-dom"

const NotFound = () => {
  return (
    <Container className="mt-5">
      <div>
        <h1>404 Not Found</h1>
        <p>The page you are looking for does not exist</p>
        <Link to={'/'}>Go to Home</Link>
      </div>
    </Container>
  )
}

export default NotFound