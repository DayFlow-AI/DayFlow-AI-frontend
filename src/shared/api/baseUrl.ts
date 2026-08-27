import axios from "axios";
import refreshToken from "./refreshToken";

const baseUrl = axios.create({
  withCredentials: true,
});

let refreshPromise = null;

const getRefreshPromise = () => {
  refreshPromise = refreshToken().finally(() => (refreshPromise = null));
  return refreshPromise;
};
baseUrl.interceptors.response.use(
  async (response) => response,
  async (error) => {
    const config = error.config;
    if (error.response?.status === 401 && !config._retry) {
      config._retry = true;
      try {
        await getRefreshPromise();
      } catch (refreshError) {
        return Promise.reject(refreshError);
      }
      return baseUrl(config);
    }
    return Promise.reject(error);
  },
);

export default baseUrl;
