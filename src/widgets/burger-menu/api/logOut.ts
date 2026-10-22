import axios from "axios";

const logOut = async () => {
  const response = await axios.post("/api/user/logout");
  return response.data;
};
export default logOut;
