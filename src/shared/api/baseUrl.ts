import axios from "axios";

const baseUrl = axios.create({
  baseURL: "http://172.30.88.250:8000",
});

export default baseUrl;
