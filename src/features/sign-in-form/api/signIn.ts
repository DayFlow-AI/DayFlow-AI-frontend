import type { SignInFormState } from "@/features/sign-in-form/model";
import baseUrl from "@/shared/api";

const signIn = async (data: SignInFormState) => {
  return await baseUrl
    .post("/api/user/login", {
      login: data.login,
      password: data.password,
    })
    .then((res) => res.data);
};
export default signIn;
