import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthSuccess = () => {

    const navigate = useNavigate();

    useEffect(() => {
        const url = new URL(window.location.href);
        const access = url.searchParams.get("access");
        const refresh = url.searchParams.get("refresh");
        const csrftoken = url.searchParams.get("csrftoken");
        const userStr = url.searchParams.get("user");

        if (access && refresh && csrftoken && userStr) {
            const user = JSON.parse(userStr);

            document.cookie = `jwt_access=${access}; path=/; max-age=3600; Secure; SameSite=None`;
            document.cookie = `jwt_refresh=${refresh}; path=/; max-age=604800; Secure; SameSite=None`;
            document.cookie = `csrftoken=${csrftoken}; path=/; max-age=604800; Secure; SameSite=None`;

            // Redirect based on role
            if (user.role === "candidate") {
                if (user.profile_completed){
                    // window.removeEventListener("message", handleMessage);
                    navigate('/candidate/dashboard');
                }
                else{
                    // window.removeEventListener("message", handleMessage);
                    navigate('/candidate/upload-resume/preview-info');
                }
            } else if (user.role === "recruiter") {
                // window.removeEventListener("message", handleMessage);
                navigate('/client/complete_informations');
            } else {
                setMessage("Login Failed, there is a problem in your informations");
            }
        }
        // window.close();
    }, []);

	return (
            <p>Finishing login...</p>
    );
};

export default AuthSuccess;
