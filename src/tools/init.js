import { useEffect } from "react";
import { useCandidateUserStore } from "../store/UserStore";
import { RefreshToken } from "../api/auth";
import { useGetAccessToken } from "../store/useAccessToken";

export default function AuthInitializer() {
  const getUser = useCandidateUserStore((s) => s.getUser);
  const isLoggedIn = useCandidateUserStore((s) => s.isLoggedIn);
  const clearUser = useCandidateUserStore((s) => s.clearUser);
  const { getAccess } = useGetAccessToken();

  useEffect(() => {
    if (!isLoggedIn) return;

    const interval = setInterval(async () => {
      try {
        console.log("Silent refresh token");
        const { access } = await RefreshToken(); // server renew cookies
        getAccess(access); // update access token in store
      } catch (err) {
        console.log("Silent refresh failed", err);
      }
    }, 10 * 60 * 1000); // refresh each 10 min

    return () => clearInterval(interval);
  }, [isLoggedIn]);


  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        await getUser(); // ✅ only call once
      } catch (err) {
        if (!mounted) return;
        clearUser();
      }
    })();

    return () => { mounted = false; };
  }, [getUser, clearUser]); // ✅ stable deps (don’t include setUser/setFlags)

  return null;
}
