import axios from "axios";

const baseUrl = axios.create({
  withCredentials: true,
});

export default baseUrl;
