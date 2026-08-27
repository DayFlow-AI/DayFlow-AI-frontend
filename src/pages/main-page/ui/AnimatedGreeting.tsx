import { motion } from "motion/react";
import style from "./MainPage.module.css";
import { useMemo } from "react";

interface Props {
  username: string;
}
const letterContainerAnimation = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};
const letterAnimations = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: {
    delay: 0.5,
  },
};

const AnimatedGreeting = ({ username }: Props) => {
  const usArray = useMemo(() => {
    return `Welcome, ${username}`.split("");
  }, [username]);

  return (
    <motion.h1
      className={style.greetingContainer}
      variants={letterContainerAnimation}
      initial={"initial"}
      animate={"animate"}
    >
      {usArray.map((item, index) => (
        <motion.span variants={letterAnimations} key={index}>
          {item}
        </motion.span>
      ))}
    </motion.h1>
  );
};
export default AnimatedGreeting;
