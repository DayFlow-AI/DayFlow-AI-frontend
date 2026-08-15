import { motion } from "motion/react";
import style from "./Loader.module.css";

const loaderAnimation = {
  initial: { scale: 0 },
  animate: { scale: 1 },
};

const Loader = () => {
  return (
    <motion.div
      variants={loaderAnimation}
      initial={loaderAnimation.initial}
      animate={loaderAnimation.animate}
      transition={{ duration: 0.01 }}
      className={style.Loader}
    >
      <h2>Loading......</h2>
    </motion.div>
  );
};

export default Loader;
