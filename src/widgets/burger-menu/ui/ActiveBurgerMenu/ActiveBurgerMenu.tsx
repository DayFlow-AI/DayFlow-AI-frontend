import { AnimatePresence, motion } from "motion/react";
import { type Dispatch, type SetStateAction, useEffect, useRef } from "react";
import style from "@/widgets/burger-menu/ui/BurgerMenu.module.css";
import BurgerMenuCloseButton from "@/widgets/burger-menu/ui/ActiveBurgerMenu/BurgerMenuCloseButton.tsx";
import BurgerMenuAddButton from "@/widgets/burger-menu/ui/ProfileSection/BurgerMenuAddButton.tsx";
import AddBoardSection from "@/widgets/burger-menu/ui/AddBoardSection/AddBoardSection.tsx";
import BurgerMenuItem from "@/widgets/burger-menu/ui/ActiveBurgerMenu/BurgerMenuItem.tsx";
import ProfileSection from "@/widgets/burger-menu/ui/ProfileSection/ProfileSection.tsx";
import { ProfileSvg } from "@/shared/ui/svg";
import type BurgerMenuProps from "@/widgets/burger-menu/model/BurgerMenuProps.ts";

interface ActiveBurgerMenuProps {
  setIsAdd: Dispatch<SetStateAction<boolean>>;
  setShow: Dispatch<SetStateAction<boolean>>;
  setProfile: Dispatch<SetStateAction<boolean>>;
  isAdd: boolean;
  profile: boolean;
  chats: BurgerMenuProps["chats"];
  setMessage: Dispatch<SetStateAction<string | undefined>>;
}

const ActiveBurgerMenu = ({
  setIsAdd,
  setShow,
  setProfile,
  isAdd,
  profile,
  chats,
  setMessage,
}: ActiveBurgerMenuProps) => {
  const burgerMenuRef = useRef<HTMLDivElement | null>(null);
  const profileSectionRef = useRef<HTMLDivElement | null>(null);
  const profileButtonRef = useRef<HTMLDivElement | null>(null);
  const addSectionRef = useRef<any>(null);
  const addButtonRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutsideBurgerMenu = (event: any) => {
      if (
        burgerMenuRef.current &&
        !burgerMenuRef.current.contains(event.target)
      ) {
        setShow(false);
      }
    };
    document.addEventListener("click", handleOutsideBurgerMenu);
    return () => {
      document.removeEventListener("click", handleOutsideBurgerMenu);
    };
  }, []);
  useEffect(() => {
    const handleOutsideProfileSection = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        profileSectionRef.current &&
        !profileSectionRef.current.contains(target) &&
        !profileButtonRef.current?.contains(target)
      ) {
        setProfile(false);
      }
    };
    document.addEventListener("click", handleOutsideProfileSection);
    return () => {
      document.removeEventListener("click", handleOutsideProfileSection);
    };
  }, []);
  useEffect(() => {
    const handleOutsideAddSection = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        addSectionRef.current &&
        !addSectionRef.current.contains(target) &&
        !addButtonRef.current?.contains(target)
      ) {
        setIsAdd(false);
      }
    };
    document.addEventListener("click", handleOutsideAddSection);
    return () => {
      document.removeEventListener("click", handleOutsideAddSection);
    };
  }, []);

  return (
    <>
      <motion.section
        ref={burgerMenuRef}
        key={"activeBurgerMenu"}
        initial={{ x: -400 }}
        animate={{ x: 0 }}
        exit={{ x: -400 }}
        transition={{ duration: 0.25, type: "spring", bounce: 0.3 }}
        className={style.burgerMenuActive}
      >
        <div className={style.burgerMenuUpperPart}>
          <BurgerMenuCloseButton
            setIsAdd={setIsAdd}
            setShow={setShow}
            setProfile={setProfile}
          />
          <BurgerMenuAddButton ref={addButtonRef} setIsAdd={setIsAdd} />
          <AnimatePresence mode={"wait"}>
            {isAdd && (
              <AddBoardSection ref={addSectionRef} setClose={setIsAdd} />
            )}
          </AnimatePresence>
          <ul className={style.burgerMenuList}>
            {chats?.map((el) => (
              <BurgerMenuItem el={el} key={el.id} />
            ))}
          </ul>
        </div>
        <AnimatePresence mode={"wait"}>
          {profile && (
            <ProfileSection ref={profileSectionRef} setMessage={setMessage} />
          )}
        </AnimatePresence>
        <div className={style.profileButton} ref={profileButtonRef}>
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
  );
};

export default ActiveBurgerMenu;
