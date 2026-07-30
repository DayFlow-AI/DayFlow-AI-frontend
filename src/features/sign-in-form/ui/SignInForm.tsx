import { useForm } from "react-hook-form";
import { useState } from "react";

const SignInForm = () => {
  const {
    handleSubmit,
    formState: { errors },
    register,
  } = useForm();
  const [passwordInputType, setPasswordInputType] =
    useState<string>("password");
  return (
    <form action="">
      <input type="text" {...register("email")} />
      <input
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
      <button type="submit">Sign In</button>
    </form>
  );
};

export default SignInForm;
