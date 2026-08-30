import baseUrl from "@/shared/api";
import type ChangePasswordResponse from "@/widgets/burger-menu/model/changePasswordResponse.ts";

const changePassword = async (
  currentP: string,
  newP: string,
): Promise<ChangePasswordResponse> => {
  const response = await baseUrl.post("/api/user/change_password", {
    current_password: currentP,
    new_password: newP,
  });
  return response.data;
};
export default changePassword;
