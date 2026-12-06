import { motion } from "motion/react";
import style from "../BurgerMenu.module.css";
import FormInput from "@/shared/ui/form-input";
import { useForm } from "react-hook-form";
import { BurgerCloseSvg } from "@/shared/ui/svg";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import createChat from "@/widgets/burger-menu/api/createChat.ts";
import type { AddBoardForm } from "@/widgets/burger-menu/api/addBoardForm.ts";
import { forwardRef } from "react";

interface addBoardSectionProps {
  setClose: (val: boolean) => void;
}

const AddBoardSection = forwardRef<HTMLDivElement, addBoardSectionProps>(
  ({ setClose }, ref) => {
    const queryClient = useQueryClient();
    const {
      handleSubmit,
      reset,
      formState: { errors },
      register,
    } = useForm<AddBoardForm>();
    const { mutateAsync } = useMutation({
      mutationKey: ["user", "boards"],
      mutationFn: createChat,
      onMutate: () => reset(),
      onSuccess: () =>
        queryClient.invalidateQueries({ queryKey: ["user", "boards"] }),
    });
    const addNewBoard = async (data: AddBoardForm) => {
      await mutateAsync(data.title);
    };

    return (
      <motion.div
        ref={ref}
        initial={{ translateY: 0, scale: 0 }}
        animate={{ translateY: 1, scale: 1 }}
        exit={{ translateY: 0, scale: 0 }}
        transition={{
          type: "tween",
          duration: 0.13,
        }}
        className={style.addBoardWindow}
      >
        <div className={style.addBoardWindowCloseBtnContainer}>
          <button
            className={style.addBoardWindowCloseBtn}
            onClick={() => setClose(false)}
          >
            <BurgerCloseSvg className={style.burgerMenuCloseButtonSVG} />
          </button>
        </div>
        <form onSubmit={handleSubmit(addNewBoard)}>
          <FormInput
            className={
              errors.title
                ? style.addBoardWindowInputError
                : style.addBoardWindowInput
            }
            placeholder={"title"}
            {...register("title", {
              required: {
                value: true,
                message: "enter value",
              },
            })}
            maxLength={20}
          />
          <div className={style.addBoardWindowSendBtnContainer}>
            <button className={style.addBoardWindowSendBtn} type={"submit"}>
              Send
            </button>
          </div>
        </form>
      </motion.div>
    );
  },
);
export default AddBoardSection;
