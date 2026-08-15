import baseUrl from "@/shared/api";

const getGoogleData = async (code: string | null) => {
  return await baseUrl
    .post("/api/oauth2/auth/callback", {
      code: code,
    })
    .then((res) => res.data);
};
export default getGoogleData;
