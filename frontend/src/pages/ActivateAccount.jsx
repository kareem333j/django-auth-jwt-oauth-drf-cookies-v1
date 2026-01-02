import { useEffect, useState } from "react";
import Container from "react-bootstrap/esm/Container"
import { Link, useParams } from "react-router-dom";
import api from "../api";
import LoadingSpinner from "../components/Loading";

const ActivateAccount = () => {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState({
        status: false,
        message: ''
    });
    const urlParams = useParams();
    const uidb64 = urlParams.uidb64;
    const token = urlParams.token;


    useEffect(() => {
        checkLink();
    }, [])

    const checkLink = async () => {
        try {
            const response = await api.get(`/user/activate/${uidb64}/${token}/`);
            console.log('response:', response);
            if (response.status === 200) {
                setError((prev) => {
                    return {
                        ...prev,
                        status: false,
                        message: ''
                    }
                })
            } else {
                setError((prev) => {
                    return {
                        ...prev,
                        status: true,
                        message: 'Invalid activation link or expired!'
                    }
                })
            }
        } catch (error) {
            console.error('error:', error);
            setError((prev) => {
                return {
                    ...prev,
                    status: true,
                    message: error.response.data.error
                }
            })
        } finally {
            setLoading(false);
        }
    }

    if (loading) {
        return (
            <Container className="d-flex flex-column justify-content-center align-items-center" style={{ height: '70vh' }}>
                <LoadingSpinner />
            </Container>
        )
    }
    return (
        <Container className="mt-5">
            {
                !error.status ?
                    <>
                        <div class="alert alert-success alert-dismissible fade show text-start" role="alert">
                            <strong>Success!</strong> Account activated successfully
                        </div>
                        <div class="alert alert-info alert-dismissible fade show text-start" role="alert">
                            <strong>Info!</strong> You can now log in to your account from the button below
                        </div>
                        <div className="d-flex justify-content-start">
                            <Link to="/login" className="btn btn-primary">Login</Link>
                        </div>
                    </> :
                    <div class="alert alert-danger alert-dismissible fade show text-start" role="alert">
                        <strong>Error!</strong> {error.message}
                    </div>
            }

        </Container>
    )
}

export default ActivateAccount