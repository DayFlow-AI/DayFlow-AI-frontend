import style from "@/pages/auth-page/ui/AuthPage.module.css";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const animateTitle = () => {
  const [isText, setIsText] = useState<boolean>(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsText((prev) => !prev);
    }, 2000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <AnimatePresence mode={"wait"}>
      <motion.span
        className={style.siteName}
        key={isText ? "make-your-day" : "day-flow"}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -15 }}
        transition={{ type: "tween", duration: 0.3 }}
      >
        {isText ? "Make your day" : "Day Flow"}
      </motion.span>
    </AnimatePresence>
  );
};

export default animateTitle;
