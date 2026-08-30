import { NavLink } from "react-router";
import style from "./BurgerMenu.module.css";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ProfileSection from "@/widgets/burger-menu/ui/ProfileSection.tsx";
import { BurgerCloseSvg, BurgerOpenSvg, ProfileSvg } from "@/shared/ui/svg";
import Message from "@/shared/ui/message";

const BurgerMenu = () => {
  const [show, setShow] = useState(false);
  const [profile, setProfile] = useState<boolean>(false);
  const [message, setMessage] = useState<string | undefined>("");
  console.log("burgerMenu");

  useEffect(() => {
    let msg: any;
    if (message) {
      msg = setTimeout(() => {
        setMessage(undefined);
      }, 2000);
    }
    return () => {
      clearTimeout(msg);
    };
  }, [message]);

  return (
    <>
      <AnimatePresence mode={"wait"}>
        {show ? (
          <>
            {message && (
              <AnimatePresence>
                <Message message={message} />
              </AnimatePresence>
            )}
            <motion.section
              key={"activeBurgerMenu"}
              initial={{ x: -400 }}
              animate={{ x: 0 }}
              exit={{ x: -400 }}
              transition={{ duration: 0.25, type: "spring", bounce: 0.3 }}
              className={style.burgerMenuActive}
            >
              <ul className={style.burgerMenuList}>
                <button
                  className={style.burgerMenuCloseButton}
                  onClick={() => {
                    setShow(false);
                    setProfile(false);
                  }}
                >
                  <BurgerCloseSvg className={style.burgerMenuCloseButtonSVG} />
                </button>
                <li className={style.burgerMenuItem}>
                  <NavLink className={style.burgerMenuLink} to={"#"}>
                    Main
                  </NavLink>
                </li>
              </ul>
              <AnimatePresence mode={"wait"}>
                {profile && <ProfileSection setMessage={setMessage} />}
              </AnimatePresence>
              <div className={style.profileButton}>
                <ProfileSvg className={style.profileSVG} />
                <button
                  onClick={() => setProfile((prev) => !prev)}
                  className={style.profileOpenButton}
                >
                  Profile
                </button>
              </div>
            </motion.section>
            <motion.div
              transition={{ duration: 0.25 }}
              className={style.fallBack}
            ></motion.div>
          </>
        ) : (
          <motion.button
            key={"idleBurgerMenu"}
            className={style.burgerMenuOpenButton}
            onClick={() => setShow(true)}
          >
            <BurgerOpenSvg className={style.burgerMenuOpenButtonSVG} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};
export default BurgerMenu;
