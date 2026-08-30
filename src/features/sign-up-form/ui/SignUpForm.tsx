import style from "./SignUpForm.module.css";
import FormInput from "@/shared/ui/form-input";
import { useForm } from "react-hook-form";
import { motion } from "motion/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import registerUser from "@/features/sign-up-form/api/registerUser.ts";
import type {
  SignUpFormState,
  SignUpFormProps,
} from "@/features/sign-up-form/model";
import { useNavigate } from "react-router";
import { useUserDataStore } from "@/shared/api";

const formAnimation = {
  transition: { duration: 0.25 },
  initial: { scale: 0, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  exit: { scale: 0, opacity: 0 },
};

const SignUpForm = ({ setIsPending }: SignUpFormProps) => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const setGoogle = useUserDataStore((state) => state.setGoogleAuthorized);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormState>({ mode: "onBlur" });

  const { mutateAsync, data } = useMutation({
    mutationFn: registerUser,
    onMutate: () => {
      setIsPending(true);
    },
    onSuccess: async () => {
      setIsPending(false);
      setGoogle(false);
      await queryClient.invalidateQueries({ queryKey: ["user", "me"] });
      navigate("/");
    },
    onError: () => {
      setIsPending(false);
    },
  });

  return (
    <motion.form
      variants={formAnimation}
      animate={formAnimation.animate}
      initial={formAnimation.initial}
      transition={formAnimation.transition}
      className={style.signUpForm}

      onSubmit={handleSubmit(async (formData) => {
        try {
          await mutateAsync(formData);
          console.log(data);
        } catch (e) {
          console.log("error:", e);
        }
      })}
    >
      <FormInput
        type="text"
        className={errors.username ? style.errorInput : ""}
        placeholder={errors.username ? errors.username.message : "Username"}
        {...register("username", {
          required: {
            value: true,
            message: "Username is required",
          },
          pattern: {
            value: /^[a-zA-Z0-9_-]{3,16}$/,
            message: "Enter valid username",
          },
        })}
      />
      <FormInput
        type="email"
        className={errors.email ? style.errorInput : ""}
        placeholder={errors.email ? errors.email.message : "Email"}
        {...register("email", {
          required: {
            value: true,
            message: "Email",
          },
          pattern: {
            value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
            message: "Enter valid email address",
          },
        })}
      />
      <FormInput
        placeholder={errors.password ? errors.password.message : "Password"}
        type="password"
        className={errors.password ? style.errorInput : ""}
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

      <button type="submit" className={style.signUpButton}>
        Register
      </button>
    </motion.form>
  );
};

export default SignUpForm;
