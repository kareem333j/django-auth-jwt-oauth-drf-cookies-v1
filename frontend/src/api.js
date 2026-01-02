import axios from "axios";

let navigateFn;
export const setNavigate = (nav) => {
  navigateFn = nav;
};

export const publicRoutes = ["/login", "/register"];

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
});

let isRefreshing = false;
let failedQueue = [];
let csrfFetching = false;
let csrfFetchedAt = null;
const CSRF_MAX_AGE = 60 * 60;

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) prom.reject(error);
    else prom.resolve(token);
  });
  failedQueue = [];
};

// --------------------------
// Get CSRF from cookie
// --------------------------
const getCookie = (name) => {
  const match = document.cookie.match(new RegExp(`(^| )${name}=([^;]+)`));
  const token = match ? decodeURIComponent(match[2]) : null;
  console.log(`CSRF Token from cookie: ${token}`);
  return token;
};

// --------------------------
// Ensure CSRF token exists
// --------------------------
const ensureCSRFToken = async () => {
  let token = getCookie("csrftoken");
  const now = Math.floor(Date.now() / 1000);

  if (token && csrfFetchedAt && now - csrfFetchedAt < CSRF_MAX_AGE) {
    console.log("Using cached CSRF token:", token);
    return token;
  }
  if (csrfFetching) {
    console.log("CSRF token fetch in progress, returning existing token:", token);
    return token;
  }

  csrfFetching = true;
  try {
    const response = await axios.get(`${import.meta.env.VITE_API_URL}/get-csrf/`, {
      withCredentials: true,
    });
    console.log("CSRF fetch response:", response);
    token = getCookie("csrftoken");
    if (token) {
      csrfFetchedAt = now;
      console.log("New CSRF token fetched:", token);
    } else {
      console.error("CSRF token not found in cookie after fetch");
    }
  } catch (err) {
    console.error("Failed to fetch CSRF token:", err);
  } finally {
    csrfFetching = false;
  }
  return token;
};

// --------------------------
// Always attach X-CSRFToken
// --------------------------
api.interceptors.request.use(
  async (config) => {
    const method = config.method?.toLowerCase();
    if (["post", "put", "patch", "delete"].includes(method)) {
      const csrfToken = await ensureCSRFToken();
      if (csrfToken) {
        config.headers = {
          ...config.headers,
          "X-CSRFToken": csrfToken,
        };
        console.log("Added X-CSRFToken header:", csrfToken);
      } else {
        console.warn("No CSRF token available for request:", config.url);
      }
    }
    return config;
  },
  (error) => {
    console.error("Request interceptor error:", error);
    return Promise.reject(error);
  }
);


// --------------------------
// Refresh token logic
// --------------------------
const refreshToken = () => api.post("/token/refresh/");
const redirectToLogin = () => {
  if (navigateFn) navigateFn("/login", { replace: true });
};

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (!error.response) {
      console.error("Network or server error:", error);
      return Promise.reject(error);
    }

    if (originalRequest.url.includes("/token/refresh/")) {
      redirectToLogin();
      return Promise.reject(error);
    }

    if (
      (error.response.status === 401 || error.response.status === 403) &&
      !originalRequest._retry
    ) {
      const isOnPublicRoute = publicRoutes.includes(window.location.pathname);
      if (isOnPublicRoute) return Promise.reject(error);

      originalRequest._retry = true;
      originalRequest._retryCount = (originalRequest._retryCount || 0) + 1;
      if (originalRequest._retryCount > 2) {
        redirectToLogin();
        return Promise.reject(error);
      }

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then(() => api(originalRequest))
          .catch((err) => Promise.reject(err));
      }

      isRefreshing = true;

      try {
        const res = await refreshToken();
        if (res.status === 200 || res.status === 201) {
          processQueue(null);
          return api(originalRequest);
        } else {
          redirectToLogin();
        }
      } catch (refreshError) {
        processQueue(refreshError, null);
        console.error("Refresh token failed:", refreshError);
        redirectToLogin();
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default api;
