import { Link } from "react-router-dom"
import AuthForm from "../components/AuthForm"

const Login = () => {
  return (
    <div>
      <AuthForm route={'/token/'} method={'login'} />
      <p style={{ margin: 'auto', textAlign: 'center' }}>Don't have an account? <Link to="/register">Register</Link></p>
    </div>
  )
}

export default Login