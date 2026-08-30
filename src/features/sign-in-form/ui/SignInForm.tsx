import { useForm } from "react-hook-form";
import style from "./SignInForm.module.css";
import FormInput from "@/shared/ui/form-input";

import { motion } from "motion/react";
import type {
  SignInFormProps,
  SignInFormState,
} from "@/features/sign-in-form/model";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import signIn from "@/features/sign-in-form/api/signIn.ts";
import { useNavigate } from "react-router";
import type { AxiosError } from "axios";
import { useUserDataStore } from "@/shared/api";

const formAnimation = {
  transition: { duration: 0.25 },
  initial: { scale: 0, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  exit: { scale: 0, opacity: 0 },
};

const SignInForm = ({ setIsPending, setMessage }: SignInFormProps) => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const setGoogle = useUserDataStore((state) => state.setGoogleAuthorized);
  const {
    handleSubmit,
    formState: { errors },
    register,
  } = useForm<SignInFormState>({ mode: "onBlur" });
  const { mutateAsync } = useMutation({
    mutationFn: signIn,
    onMutate: () => {
      setIsPending(true);
    },
    onSuccess: async () => {
      setIsPending(false);
      setGoogle(false);
      await queryClient.invalidateQueries({ queryKey: ["user", "me"] });
      navigate("/");
    },
    onError: (error) => {
      setIsPending(false);
      const err = (error as AxiosError<{ detail: string }>).response?.data
        .detail;
      setMessage(err);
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
        type={"text"}
        className={errors.login ? style.errorInput : ""}
        placeholder={errors.login ? errors.login.message : "Email or Username"}

        {...register("login", {
          required: {
            value: true,
            message: "Email or Username is required",
          },
          pattern: {
            value:
              /^(?:[a-zA-Z0-9_-]{3,16}|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})$/,
            message: "Enter valid email address or username",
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
            message: "Password",
          },
          pattern: {
            value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/,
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
