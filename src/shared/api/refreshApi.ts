import axios from "axios";

const refreshApi = axios.create({
  withCredentials: true,
});

export default refreshApi;
