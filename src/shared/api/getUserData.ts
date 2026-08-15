import baseUrl from "@/shared/api/baseUrl.ts";

const getUserData = async () => {
  return await baseUrl.get("/api/user/me").then((res) => res.data);
};
export default getUserData;
