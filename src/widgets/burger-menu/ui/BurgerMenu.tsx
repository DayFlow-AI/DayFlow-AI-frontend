import style from "./BurgerMenu.module.css";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BurgerOpenSvg } from "@/shared/ui/svg";
import Message from "@/shared/ui/message";
import type BurgerMenuProps from "@/widgets/burger-menu/model/BurgerMenuProps.ts";
import ActiveBurgerMenu from "@/widgets/burger-menu/ui/ActiveBurgerMenu/ActiveBurgerMenu.tsx";

const BurgerMenu = ({ chats }: BurgerMenuProps) => {
  const [show, setShow] = useState(false);
  const [profile, setProfile] = useState<boolean>(false);
  const [isAdd, setIsAdd] = useState<boolean>(false);
  const [message, setMessage] = useState<string | undefined>("");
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
            <ActiveBurgerMenu
              setIsAdd={setIsAdd}
              setShow={setShow}
              setProfile={setProfile}
              isAdd={isAdd}
              profile={profile}
              chats={chats}
              setMessage={setMessage}
            />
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
