import { motion } from "motion/react";
import style from "./Message.module.css";

interface Props {
  message: string;
}
const messageAnimations = {
  initial: { scale: 0 },
  animate: { scale: 1 },
  exit: { scale: 0 },
};
const Message = ({ message }: Props) => {
  return (
    <motion.div
      variants={messageAnimations}
      initial={messageAnimations.initial}
      animate={messageAnimations.animate}
      exit={messageAnimations.exit}
      transition={{ duration: 0.2 }}
      className={style.Message}
    >
      <h2>{message}</h2>
    </motion.div>
  );
};
export default Message;
