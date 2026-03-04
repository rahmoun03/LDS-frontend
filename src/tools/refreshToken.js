import jwtDecode from "jwt-decode";
import axios from "axios";

let refreshTimer;

export function scheduleTokenRefresh(accessToken, refreshFn) {
  const { exp } = jwtDecode(accessToken); // seconds
  const expiresIn = exp * 1000 - Date.now();
  const refreshTime = expiresIn - 60 * 1000; // 1 min before expiry

  if (refreshTimer) clearTimeout(refreshTimer);

  if (refreshTime > 0) {
    refreshTimer = setTimeout(refreshFn, refreshTime);
  }
}
