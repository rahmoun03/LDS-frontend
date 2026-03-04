// src/pages/AuthSuccess.jsx
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useGetAccessToken } from "../store/useAccessToken";
import { useSocketStore } from "../store/socketStore";
import { useCandidateUserStore } from "../store/UserStore";
import LoadingPage from "../tools/ProtectRouts"; // fix import
import { useGetProfileData } from "../hook/useProfile";

export default function AuthSuccess() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { getAccess } = useGetAccessToken();
    const setUser = useCandidateUserStore((s) => s.setUser);
    const isHydrated = useCandidateUserStore((s) => s.isHydrated);
    const {profile} = useGetProfileData();
    const connect = useSocketStore((e) => e.connect)
    const access = useGetAccessToken((e) => e.access)

    useEffect(() => {
        const token = searchParams.get("access");

        if (!token) {
            navigate("/login", { replace: true });
            return;
        }

        const loadUser = async () => {
            getAccess(token);
        };

        loadUser();
    }, [searchParams, navigate]);

    useEffect(() => {
        if (isHydrated && profile) {
            console.log("---------> profile data", profile);
            if (profile.is_staff) {
                navigate("/admin/pages/dashboard", { replace: true });
            } else if (profile.role === "candidate") {
                if (profile.profile_completed) {
                    console.log('navigating to candidate dashboard')
                    navigate("/candidate/dashboard", { replace: true });
                } else {
                    navigate("/candidate/upload-resume/preview-info", { replace: true });
                }
            } else if (profile.role === "client") {
                if (profile.profile_completed) {
                    navigate("/client/explore", { replace: true });
                } else {
                    navigate("/client/complete_informations", { replace: true });
                }
            } else {
                navigate("/", { replace: true });
            }
        }
    }, [isHydrated, profile, navigate]);


    useEffect(() => {
        console.log('RegistrationLayout - access changed : ', access);
        connect(access);
    }, [access]);
    
    return (
        <div className="flex h-screen items-center justify-center">
            <LoadingPage />
        </div>
    );
}
