import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import Container from "react-bootstrap/esm/Container";
import LoadingSpinner from "./Loading";

const AuthCallback = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const currentUrl = window.location.href;
        let provider = null;

        if (currentUrl.includes("github")) provider = "github";
        else if (currentUrl.includes("google")) provider = "google";
        else if (currentUrl.includes("facebook")) provider = "facebook";
        else if (currentUrl.includes("x")) provider = "x";

        if (!provider) return;

        // Check for error in URL parameters
        // Example: ?error=access_denied&error_description=The+user+denied+your+request.
        const urlParams = new URLSearchParams(window.location.search);
        const error = urlParams.get("error");
        const errorDescription = urlParams.get("error_description");
        if (error) {
            console.error(`❌ ${provider} OAuth Error: ${errorDescription}`);
            alert("OAuth login failed or was cancelled.");
            navigate("/login", { replace: true });
            return;
        }
        // // //

        let code = null;
        let state = null;
        let auth_token = null;

        if (provider === "google") {
            // Google returns auth_token in URL hash fragment
            const hashParams = new URLSearchParams(window.location.hash.substring(1));
            auth_token = hashParams.get("id_token");
        } else {
            // Other providers return code and state in URL query parameters
            const urlParams = new URLSearchParams(window.location.search);
            code = urlParams.get("code");
            state = urlParams.get("state");
        }
        // for google OAuth => token
        if (provider === "google" && auth_token) {
            api
                .post(`/oauth/google/`, { auth_token: auth_token })
                .then(() => {
                    navigate("/", { replace: true });
                })
                .catch((err) => {
                    if (err.status === 403) {
                        alert(err.response.data.detail);
                    }
                    navigate("/login", { replace: true });
                });
        } else if (code) {
            // for other OAuth providers => code
            api
                .post(`/oauth/${provider}/`, { code, state })
                .then((res) => {
                    console.log(`✅ ${provider} login success:`, res.data);
                    navigate("/", { replace: true });
                })
                .catch((err) => {
                    if (err.status === 403) {
                        alert(err.response.data.detail);
                    }
                    navigate("/login", { replace: true });
                });
        }
    }, [navigate]);

    return (
        <Container className="d-flex flex-column justify-content-center align-items-center" style={{ height: '70vh' }}>
            <LoadingSpinner />
        </Container>
    );
};

export default AuthCallback;
