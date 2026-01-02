import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import { ACCESS_TOKEN, REFRESH_TOKEN } from "../constants";
import '../styles/form.css';
import OAuthButton from "./OAuthButton";

const AuthForm = ({ route, method }) => {
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const name = method === 'login' ? 'Login' : 'Register';

    // Google OAuth
    const handleGoogleLogin = () => {
        const clientId = "9424209735-i59dqr7kmkptahe1vtuuhml8057op3bc.apps.googleusercontent.com";
        const redirectUri = "http://localhost:5173/auth/callback?provider=google/";
        const googleAuthUrl = `https://accounts.google.com/o/oauth2/v2/auth/oauthchooseaccount?scope=openid%20email%20profile&response_type=id_token&client_id=${clientId}&redirect_uri=${redirectUri}&nonce=1234&service=lso&o2v=2&flowName=GeneralOAuthFlow`

        window.location.href = googleAuthUrl;
    };

    // Facebook OAuth
    const handleFacebookLogin = () => {
        const clientId = "1951714798729563";
        const redirectUri = "http://localhost:5173/auth/callback?provider=facebook";
        const scope = "email,public_profile";
        const facebookAuthUrl = `https://www.facebook.com/v21.0/dialog/oauth?client_id=${clientId}&redirect_uri=${redirectUri}&scope=${scope}`;
        window.location.href = facebookAuthUrl;
    };

    // Twitter (X) OAuth
    const handleXLogin = () => {
        const clientId = "b21PYzA2T0NWTk5wc3NzQkdLVDg6MTpjaQ";
        const redirectUri = "http://localhost:5173/auth/callback?provider=x";
        const scope = "tweet.read users.read offline.access";
        const responseType = "code";
        const xAuthUrl = `https://x.com/i/oauth2/authorize?response_type=${responseType}&client_id=${clientId}&redirect_uri=${redirectUri}&scope=${scope}&state=state&code_challenge=challenge&code_challenge_method=plain`;
        window.location.href = xAuthUrl;
    };


    // GitHub OAuth
    const handleGitHubLogin = () => {
        const clientId = "Ov23li9W930jKlsOgKPF"; // must be secure 
        const redirectUri = "http://localhost:5173/auth/callback?provider=github"; // the same as registered in GitHub OAuth App settings
        const scope = "read:user user:email";
        const state = "state123";

        const githubAuthUrl = `https://github.com/login/oauth/authorize?client_id=${clientId}&redirect_uri=${redirectUri}&scope=${scope}&state=${state}`;
        window.location.href = githubAuthUrl;
    };

    const handleSubmit = async (e) => {
        setLoading(true);
        e.preventDefault();

        const data = name === 'Login' ? { username, password } : { username, email, password, confirm_password: confirmPassword };

        try {
            const res = await api.post(route, data);
            if (res.status === 200 || res.status === 201) {
                navigate('/', { replace: true });
            }
            else {
                navigate("/login")
            }
        } catch (error) {
            let errorMessage = "";
            if (error?.response?.data) {
                for (const key in error.response.data) {
                    errorMessage += (`${key}: ${error.response.data[key]}
`);
                }
                alert(errorMessage);
            } else {
                alert("An error occurred. Please try again.");
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="form-container text-center">
            <form onSubmit={handleSubmit} className="form-box d-flex flex-column gap-0 w-100">
                <h1>{name}</h1>
                <input
                    className="form-input w-100"
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    disabled={loading}
                    required
                />
                {
                    method === 'register' &&
                    <input
                        className="form-input w-100"
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={loading}
                        required
                    />
                }
                <input
                    className="form-input w-100"
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={loading}
                    required
                />
                {
                    method === 'register' &&
                    <input
                        className="form-input w-100"
                        type="password"
                        placeholder="Confirm Password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        disabled={loading}
                        required
                    />
                }
                {
                    method === 'login' &&
                    <p className="text-start mb-0"><Link to="/forgot-password">Forgot Password?</Link></p>
                }
                <button
                    className="form-button w-100"
                    type="submit"
                    disabled={loading}
                >
                    {loading ? "Loading..." : name}
                </button>
            </form>
            <div className="d-flex justify-center align-items-center gap-2 my-3 w-100">
                <hr className="w-50" style={{ height: "1px", backgroundColor: "red" }} />
                OR
                <hr className="w-50" style={{ height: "1px", backgroundColor: "red" }} />
            </div>
            <div className="d-flex flex-column gap-3 w-100">
                <OAuthButton
                    text={`${name} with Google`}
                    image_src="https://img.icons8.com/color/48/000000/google-logo.png"
                    handleClick={handleGoogleLogin}
                />
                <OAuthButton
                    text={`${name} with Facebook`}
                    image_src="https://img.icons8.com/?size=100&id=uLWV5A9vXIPu&format=png&color=000000"
                    handleClick={handleFacebookLogin}
                />
                <OAuthButton
                    text={`${name} with X`}
                    image_src="https://img.icons8.com/?size=100&id=YfCbGWCWcuar&format=png&color=000000"
                    handleClick={handleXLogin}
                />
                <OAuthButton
                    text={`${name} with GitHub`}
                    image_src="https://img.icons8.com/?size=100&id=62856&format=png&color=000000"
                    handleClick={handleGitHubLogin}
                />
            </div>
        </div>

    )
}

export default AuthForm