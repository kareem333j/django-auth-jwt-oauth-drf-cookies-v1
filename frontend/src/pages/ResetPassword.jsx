import { useEffect, useRef, useState } from "react";
import Container from "react-bootstrap/esm/Container"
import { useNavigate, useParams } from "react-router-dom";
import api from "../api";

const ResetPassword = () => {
    const closeAlertRef = useRef(null);
    const [loading, setLoading] = useState(false);
    const [dataForms, setDataForms] = useState({
        new_password: '',
        confirm_password: ''
    });
    const [validLink, setValidLink] = useState(true);
    const urlParams = useParams();
    const uidb64 = urlParams.uidb64;
    const token = urlParams.token;
    const navigate = useNavigate();


    useEffect(() => {
        checkLink();
    }, [])

    const checkLink = async () => {
        try {
            const response = await api.get(`/user/reset-password/${uidb64}/${token}/`);
            if (response.status === 200) {
                setValidLink(true);
            } else {
                setValidLink(false);
            }
        } catch (error) {
            console.error(error);
            setValidLink(false);
        }
    }


    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        try {
            const response = await api.post(`/user/reset-password/${uidb64}/${token}/`, dataForms);

            if (response.status === 200 || response.status === 201) {
                alert('Password changed successfully!');
                navigate('/');
            } else {
                const errorData = await response.json();
                console.error(errorData);
                alert(errorData.detail);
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
            setLoading(false);
        }
    }

    const handleFormChange = (e) => {
        setDataForms({
            ...dataForms,
            [e.target.name]: e.target.value
        });
    }

    return (
        <Container className="mt-5">
            {
                validLink ?
                    <div className="form-container text-center">
                        <div ref={closeAlertRef} class="alert alert-warning alert-dismissible fade show text-start" role="alert">
                            <strong>Note!</strong> If you using social login (Google, Facebook, etc), you can't Change password here.
                            you only can login with social account.
                            if you reset password here, you can't login with social account anymore.
                            you can only login with username and password, your account will changed from social account to local account!
                            <button onClick={() => { closeAlertRef.current.remove(); }} type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                        </div>
                        <form onSubmit={handleSubmit} className="form-box d-flex flex-column gap-0 w-100">
                            <h3>Change Password</h3>
                            <input
                                className="form-input w-100"
                                type="password"
                                placeholder="New Password"
                                name="new_password"
                                value={dataForms.new_password}
                                onChange={handleFormChange}
                                disabled={loading}
                                required
                            />
                            <input
                                className="form-input w-100"
                                type="password"
                                placeholder="Confirm New Password"
                                name="confirm_password"
                                value={dataForms.confirm_password}
                                onChange={handleFormChange}
                                disabled={loading}
                                required
                            />
                            <button className="btn btn-primary mt-3" type="submit" disabled={loading}>
                                {loading ? "Loading..." : "Change Password"}
                            </button>
                        </form>
                    </div> :
                    <div class="alert alert-danger alert-dismissible fade show text-start" role="alert">
                        <strong>Error!</strong> Invalid password reset link.
                    </div>
            }

        </Container>
    )
}

export default ResetPassword