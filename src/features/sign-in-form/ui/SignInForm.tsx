import { useForm } from "react-hook-form";
import { useState } from "react";
import style from "./SignInForm.module.css";
import FormInput from "../../../shared/ui/form-input";

const SignInForm = () => {
  const {
    handleSubmit,
    formState: { errors },
    register,
  } = useForm();
  const [passwordInputType, setPasswordInputType] =
    useState<string>("password");
  return (
    <form className={style.signInForm} action="">
      <FormInput type="text" placeholder="Email" {...register("email")} />
      <FormInput
        placeholder="Password"
        type={passwordInputType}
        {...register("password", {
          required: {
            value: true,
            message: "this field is required",
          },
          pattern: {
            value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/,
            message:
              "must be at least 8 characters and contain uppercase letter",
          },
        })}
      />

      <button type="submit" className={style.signInButton}>
        Sign In
      </button>
    </form>
  );
};

export default SignInForm;
