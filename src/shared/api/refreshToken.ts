import refreshApi from "./refreshApi";

const refreshToken = async () => {
  return await refreshApi.get("/api/user/refresh").then((res) => {
    return res.data;
  });
};

export default refreshToken;
