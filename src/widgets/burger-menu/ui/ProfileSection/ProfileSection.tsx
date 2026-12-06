import style from "@/widgets/burger-menu/ui/BurgerMenu.module.css";
import { AnimatePresence, motion } from "motion/react";
import { useUserDataStore } from "@/shared/api";
import { useShallow } from "zustand/react/shallow";
import { useState } from "react";
import FormInput from "@/shared/ui/form-input";
import { useForm } from "react-hook-form";
import type FormState from "@/widgets/burger-menu/model/formState.ts";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import changePassword from "@/widgets/burger-menu/api/changePassword.ts";
import type ProfileSectionProps from "@/widgets/burger-menu/model/profileSectionProps.ts";
import type ChangePasswordResponse from "@/widgets/burger-menu/model/changePasswordResponse.ts";
import type ChangePasswordError from "@/widgets/burger-menu/model/changePasswordError.ts";
import type { AxiosError } from "axios";
import logOut from "@/widgets/burger-menu/api/logOut.ts";

const ProfileSection = ({ setMessage, ref }: ProfileSectionProps) => {
  const [change, setChange] = useState(false);
  const queryClinet = useQueryClient();
  const { username, email, isGoogle } = useUserDataStore(
    useShallow((state) => ({
      username: state.userName,
      email: state.email,
      isGoogle: state.isGoogleAuthorized,
    })),
  );

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<FormState>({ mode: "onBlur" });

  const { mutateAsync } = useMutation<
    ChangePasswordResponse,
    AxiosError<ChangePasswordError>,
    FormState
  >({
    mutationKey: ["change", "password"],
    mutationFn: ({ current_password, new_password }: FormState) =>
      changePassword(current_password, new_password),
    onError: (Error) => {
      setMessage(Error.response?.data.detail);
      reset();
    },
    onSuccess: async (response) => {
      setMessage(response?.detail);
      await queryClinet.invalidateQueries({ queryKey: ["user", "me"] });
      reset();
      setChange(false);
    },
  });

  const logOutUser = useMutation({
    mutationKey: ["logout"],
    mutationFn: logOut,
    onSuccess: () => {
      window.location.reload();
    },
    onError: (Error) => {
      setMessage(Error.message);
    },
  });

  const sendForm = async (data: FormState) => {
    await mutateAsync(data);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ translateY: 350, scale: 0 }}
      animate={{ translateY: 1, scale: 1 }}
      exit={{ translateY: 350, scale: 0 }}
      transition={{
        type: "tween",
        duration: 0.13,
      }}
      className={style.profileWindow}
    >
      <h2>{username}</h2>
      <h2>{email}</h2>
      <div className={style.profileSectionLogOutButtonContainer}>
        <button
          className={style.profileSectionLogOutButton}
          onClick={() => logOutUser.mutateAsync()}
        >
          log out
        </button>
      </div>
      <AnimatePresence mode={"popLayout"}>
        {!isGoogle && !change && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "tween", duration: 0.1 }}
            className={style.profileSectionButton}
            onClick={() => setChange(true)}
          >
            change password
          </motion.button>
        )}
      </AnimatePresence>
      <AnimatePresence mode={"popLayout"}>
        {change && (
          <motion.form
            onSubmit={handleSubmit(sendForm)}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "tween", duration: 0.1 }}
            className={style.profileSectionForm}
          >
            <FormInput
              placeholder={
                errors.current_password
                  ? errors.current_password.message
                  : "enter current password"
              }
              className={style.profileSectionInput}
              {...register("current_password", {
                required: {
                  value: true,
                  message: "this field is required",
                },
              })}
            />
            <FormInput
              placeholder={
                errors.new_password
                  ? errors.new_password.message
                  : "enter new password"
              }
              className={style.profileSectionInput}
              {...register("new_password", {
                required: {
                  value: true,
                  message: "this field is required",
                },
                pattern: {
                  value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/,
                  message:
                    "must be at least 8 characters and contain uppercase letter",
                },
              })}
            />
            <div className={style.profileSectionButtonBlock}>
              <button className={style.profileSectionButton}>submit</button>
              <button
                type={"button"}
                className={style.profileSectionButton}
                onClick={() => setChange(false)}
              >
                cancel
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
export default ProfileSection;
