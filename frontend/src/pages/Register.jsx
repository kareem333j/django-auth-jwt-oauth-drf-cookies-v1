import { Link } from "react-router-dom"
import AuthForm from "../components/AuthForm"

const Register = () => {
  return (
    <div>
      <AuthForm route={'/user/register/'} method={'register'} />
      <p style={{ margin: 'auto', textAlign: 'center' }}>Already have an account? <Link to="/login">Login</Link></p>
    </div>
  )
}

export default Register