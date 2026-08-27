import baseUrl from "@/shared/api/baseUrl.ts";
import type IUserData from "@/shared/model";
import { useUserDataStore } from "@/shared/api";

const getUserData = async () => {
  return await baseUrl.get<IUserData>("/api/user/me").then((res) => {
    const { setData } = useUserDataStore.getState();
    setData(res.data.username!, res.data.email!);
    return res.data;
  });
};
export default getUserData;
