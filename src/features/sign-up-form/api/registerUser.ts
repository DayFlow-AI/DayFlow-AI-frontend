import type { SignUpFormState } from "@/features/sign-up-form/model";
import baseUrl from "@/shared/api";

const registerUser = async (data: SignUpFormState) => {
  return await baseUrl.post("/api/user/register", {
    email: data.email,
    username: data.username,
    password: data.password,
  });
};

export default registerUser;
