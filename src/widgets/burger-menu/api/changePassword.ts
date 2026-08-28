import baseUrl from "@/shared/api";

const changePassword = async (currentP: string, newP: string) => {
  await baseUrl.post("/api/user/change_password", {
    current_password: currentP,
    new_password: newP,
  });
};
export default changePassword;
