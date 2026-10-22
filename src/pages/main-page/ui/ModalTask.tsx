import { createPortal } from "react-dom";
import { HexColorPicker } from "react-colorful";
import style from "./MainPage.module.css";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "motion/react";
import { useWebSocket } from "@/shared/lib";

interface Props {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  styles: { x: number; y: number };
}
interface IFormProps {
  text: string;
  color: string;
  status: string;
}
const animations = {
  initial: { scale: 0 },
  animate: { scale: 1 },
  transition: { duration: 0.3 },
};
const ModalTask = ({ isOpen, setIsOpen, styles }: Props) => {
  const [color, setColor] = useState<string>("#aabbcc");
  const [title, setTitle] = useState<string>("New Task");
  const [click, setClick] = useState<boolean>(false);
  const { handleSubmit, register } = useForm<IFormProps>();
  const { socket, isSocketOpen } = useWebSocket();

  const onSubmit = (data: IFormProps) => {
    setIsOpen(false);
    const dataToSend = {
      mode: "new_card",
      body: {
        title: title,
        color: data.color,
        status: data.status,
        text: data.text,
        chat_id: 1,
      },
    };
    console.log(socket);
    console.log(isSocketOpen);
    if (isSocketOpen && socket) {
      socket.send(JSON.stringify(dataToSend));
      console.log("Sending...");
    }
  };

  if (!isOpen) return null;

  return createPortal(
    <motion.div
      style={{ left: styles.x, top: styles.y }}
      variants={animations}
      animate={"animate"}
      initial={"initial"}
      className={style.modal}
    >
      <section className={style.modalUpperSection}>
        {!click ? (
          <h2 className={style.modalHeader} onClick={() => setClick(true)}>
            {title.length > 0 ? title : "New Task"}
          </h2>
        ) : (
          <input
            maxLength={15}
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={style.modalHeaderInput}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                setClick(false);
              }
            }}
          />
        )}

        <button
          className={style.modalCloseBtn}
          onClick={() => setIsOpen(false)}
        >
          x
        </button>
      </section>
      <section className={style.modalLowerSection}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <textarea
            placeholder={"Text"}
            {...register("text")}
            className={style.modalInput}
            maxLength={370}
          />
          <select className={style.modalSelect} {...register("status")}>
            <option value="completed">completed</option>
            <option value="in_progress">in progress</option>
            <option value="pending">pending</option>
            <option value="cancelled">cancelled</option>
            <option value="new">new</option>
          </select>
          <HexColorPicker color={color} onChange={setColor} />
          <button className={style.modalSendButton}>Submit</button>
        </form>
      </section>
    </motion.div>,

    document.body,
  );
};
export default ModalTask;
