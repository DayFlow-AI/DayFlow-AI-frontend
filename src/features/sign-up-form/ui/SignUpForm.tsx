import style from "../../sign-in-form/ui/SignInForm.module.css";
import FormInput from "../../../shared/ui/form-input";
import { useForm } from "react-hook-form";
import type SignUpFormState from "../model";

const SignUpForm = () => {
  const { register, handleSubmit, setFocus } = useForm<SignUpFormState>();

  return (
    <form
      className={style.signInForm}
      onSubmit={handleSubmit(() => setFocus("username"))}
    >
      <FormInput
        type="email"

        placeholder="Username"
        {...register("username", {
          pattern: {
            value: /^[a-zA-Z0-9_-]{3,16}$/,
            message: "Enter valid username",
          },
        })}
      />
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
      <button type="submit" className={style.signInButton}>
        Register
      </button>
    </form>
  );
};

export default SignUpForm;
