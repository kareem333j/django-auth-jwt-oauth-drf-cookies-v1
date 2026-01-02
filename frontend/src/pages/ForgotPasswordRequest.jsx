import { useState } from "react";
import Container from "react-bootstrap/esm/Container"
import api from "../api";

const ForgotPasswordRequest = () => {
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [sended, setSended] = useState(false);
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await api.post('/user/forgot-password/', { email });
            if (response.status === 200 || response.status === 201) {
                alert('If an account with that email exists, a password reset link has been sent.');
                setSended(true);
                setEmail('');
            }
        } catch (error) {
            alert("An error occurred. Please try again.");
            console.error(error);
        } finally {
            setLoading(false);
        }
    }
    return (
        <Container className="mt-5">
            <div className="form-container text-center">
                {
                    sended ?
                        <div class="alert alert-success alert-dismissible fade show text-start" role="alert">
                            <strong>Success!</strong> If an account with that email exists, a password reset link has been sent
                            , please check your email.
                        </div> :
                        <form onSubmit={handleSubmit} className="form-box d-flex flex-column gap-0 w-100">
                            <h3>Forgot Password</h3>
                            <input
                                className="form-input w-100"
                                type="email"
                                placeholder="Enter your email"
                                name="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={loading}
                                required
                            />
                            <button className="btn btn-primary mt-3" type="submit" disabled={loading}>
                                {loading ? "Loading..." : "Send Reset Link"}
                            </button>
                        </form>
                }
            </div>
        </Container>
    )
}

export default ForgotPasswordRequest