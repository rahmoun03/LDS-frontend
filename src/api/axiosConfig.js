// import axios from 'axios';
// import { getCookieValue } from "@/tools/getCookieValue";
// import { RefreshToken } from './auth'

// // const cookies = new Cookies();


// // const BASE_URL = `${window.location.origin}/api`;
// // const BASE_URL = `http://127.0.0.1:4444/api`;
// const BASE_URL = `/api`;
// // const BASE_URL = 'https://pleased-severely-glider.ngrok-free.app/api';

// console.log('BASEURL', BASE_URL);


// const instance = axios.create({
//   baseURL: BASE_URL,
//   withCredentials: true,
//   headers: {
//     "Content-Type": "application/json",
	
//     // "X-CSRFToken": getCookieValue("csrftoken") || null,
//     // "Authorization": `Bearer ${getCookieValue("jwt_access")}`
//   }
// });

// instance.interceptors.request.use(
//   async (config) => {
//     const csrfToken = getCookieValue("csrftoken");

//     if (csrfToken) {
//       config.headers["X-CSRFToken"] = csrfToken;
//     }
//     // console.log('----> : inside the interceptor' , config.headers)
//     return config;
//   }, error => {
//     return Promise.reject(error);
//   });



// function deleteAllCookies() {
//   const cookies = document.cookie.split(";");

//   for (let i = 0; i < cookies.length; i++) {
//     const cookie = cookies[i];
//     const eqPos = cookie.indexOf("=");
//     const name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie;
//     document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT";
//   }
// }


// instance.interceptors.response.use(
//   response => response,
//   async error => {
//     console.log("Interceptor caught error:", error.status); // debug line

//     if (!error.response) {
//       console.error("Network or CORS error:", error.message);
//       return Promise.reject(error);
//     }

//     const config = error.config; // better naming than "statusCode"

//     if ((error.status === 401 && !config._retry) || (error.status === 403 && !config._retry)) {
//       config._retry = true;
//       deleteAllCookies();
//        await RefreshToken();
//       return instance(config); // retry request after refresh
//     }

//     if (error.status === 403) {
//       console.warn("403: CSRF token expired or invalid");
//       const csrfToken = getCookieValue("csrftoken");
//       if (csrfToken) {
//         config.headers["X-CSRFToken"] = csrfToken;
//       }
//     }

//     return Promise.reject(error);
    
//   }
// );


// export default instance;


import axios from "axios";
import { RefreshToken } from "./auth";
import { getCookieValue } from "@/tools/getCookieValue";

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach(prom => {
    if (error) prom.reject(error);
    else {
      prom.resolve(token);
    }
  });

  failedQueue = [];
};

const instance = axios.create({
  baseURL: "/api",
  withCredentials: true,
  headers: { "Content-Type": "application/json" }
});

// REQUEST INTERCEPTOR
instance.interceptors.request.use(config => {
  const csrfToken = getCookieValue("csrftoken");
  if (csrfToken) config.headers["X-CSRFToken"] = csrfToken;
  return config;
});

// RESPONSE INTERCEPTOR
instance.interceptors.response.use(
  res => res,
  async error => {
    if (!error.response) return Promise.reject(error);

    const original = error.config;
    const status = error.response.status;

    // If unauthorized + not retried before
    if (status === 401 && !original._retry) {
      // avoid infinite loop
      original._retry = true;

      // If refresh already in progress → push request to queue
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then(() => instance(original))
          .catch(err => Promise.reject(err));
      }

      // Start refresh
      isRefreshing = true;

      try {
        await RefreshToken(); // server sets new cookies

        processQueue(null);

        return instance(original); // retry original request
      } catch (err) {
        processQueue(err, null);
        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default instance;
