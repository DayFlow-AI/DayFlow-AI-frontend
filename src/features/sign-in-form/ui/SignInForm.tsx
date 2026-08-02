import { useForm } from "react-hook-form";
import style from "./SignInForm.module.css";
import FormInput from "../../../shared/ui/form-input";
import type SignInFormState from "../model";

const SignInForm = () => {
  const {
    handleSubmit,
    setFocus,
    formState: { errors },
    register,
  } = useForm<SignInFormState>();
  return (
    <form
      className={style.signInForm}
      onSubmit={handleSubmit(() => setFocus("email"))}
    >
      <FormInput
        type="email"

        placeholder="Email"
        {...register("email", {
          pattern: {
            value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
            message: "Enter valid email address",
          },
        })}
      />
      <FormInput
        placeholder="Password"
        type="password"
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
      <label htmlFor="checkbox" className={style.checkboxLabel}>
        <span>remember you?</span>
        <FormInput
          id="checkbox"
          type={"checkbox"}
          className={style.checkboxRemember}
          {...register("checkbox")}
        />
      </label>
      <button type="submit" className={style.signInButton}>
        Sign In
      </button>
    </form>
  );
};

export default SignInForm;
