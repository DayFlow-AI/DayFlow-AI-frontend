import type { SignInFormState } from "@/features/sign-in-form/model";
import baseUrl from "@/shared/api";

const signIn = async (data: SignInFormState) => {
  return await baseUrl.post("/user/login", {
    login: data.email,
    password: data.password,
  });
};
export default signIn;
