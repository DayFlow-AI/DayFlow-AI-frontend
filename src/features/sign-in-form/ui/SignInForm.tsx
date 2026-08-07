import { useForm } from "react-hook-form";
import style from "./SignInForm.module.css";
import FormInput from "@/shared/ui/form-input";

import { motion } from "motion/react";
import type {
  SignInFormProps,
  SignInFormState,
} from "@/features/sign-in-form/model";
import { useMutation } from "@tanstack/react-query";
import signIn from "@/features/sign-in-form/api/signIn.ts";

const SignInForm = ({ setIsPending }: SignInFormProps) => {
  console.log("SignInForm rendered");

  const {
    handleSubmit,
    formState: { errors },
    register,
  } = useForm<SignInFormState>({ mode: "onSubmit" });
  const formAnimation = {
    transition: { duration: 0.25 },
    initial: { scale: 0, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 0, opacity: 0 },
  };
  const { mutateAsync } = useMutation({
    mutationFn: signIn,
    onMutate: () => {
      setIsPending(true);
    },
    onSuccess: () => {
      setIsPending(false);
    },
    onError: () => {
      setIsPending(false);
    },
  });

  return (
    <motion.form
      variants={formAnimation}
      initial={formAnimation.initial}
      animate={formAnimation.animate}
      exit={formAnimation.exit}
      transition={formAnimation.transition}
      className={style.signInForm}
      onSubmit={handleSubmit(async (data) => {
        try {
          await mutateAsync(data);
        } catch (e) {
          console.log("error:", e);
        }
      })}
    >
      <FormInput
        type="email"
        className={errors.email ? style.errorInput : ""}
        placeholder={errors.email ? errors.email.message : "Email"}

        {...register("email", {
          required: {
            value: true,
            message: "this field is required",
          },
          pattern: {
            value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
            message: "Enter valid email address",
          },
        })}
      />
      <FormInput
        placeholder={errors.password ? errors.password.message : "Password"}
        className={errors.password ? style.errorInput : ""}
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
      <button
        disabled={Object.keys(errors).length > 0}
        type="submit"
        className={style.signInButton}
      >
        Sign In
      </button>
    </motion.form>
  );
};

export default SignInForm;
