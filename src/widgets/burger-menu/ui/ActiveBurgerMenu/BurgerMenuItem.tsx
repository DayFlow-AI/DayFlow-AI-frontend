import style from "@/widgets/burger-menu/ui/BurgerMenu.module.css";
import { NavLink } from "react-router";
import { ThreeDotsSvg } from "@/shared/ui/svg";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import deleteBoard from "../../api/deleteBoard";
import { useMutation, useQueryClient } from "@tanstack/react-query";

interface IBurgerItemProps {
  el: { id: number; title: string };
}
const BurgerMenuItem = ({ el }: IBurgerItemProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const ulRef = useRef<HTMLUListElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  let queryClient = useQueryClient();
  useEffect(() => {
    const handleOutsideListClick = (event: any) => {
      if (
        ulRef.current &&
        !ulRef.current.contains(event?.target) &&
        !buttonRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("click", handleOutsideListClick);
    return () => {
      document.removeEventListener("click", handleOutsideListClick);
    };
  }, [isOpen]);

  const { mutateAsync } = useMutation({
    mutationKey: ["user", "boards"],
    mutationFn: deleteBoard,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["user", "boards"] }),
  });

  const deleteBoardById = async (id: number) => {
    await mutateAsync(id);
  };

  return (
    <li className={style.burgerMenuItem}>
      <div className={style.burgerMenuItemTitle}>
        <NavLink className={style.burgerMenuLink} to={"#"}>
          {el.title}
        </NavLink>
      </div>
      <div
        className={style.burgerMenuItemMenu}
        style={{ position: "relative" }}
      >
        <button
          ref={buttonRef}
          className={style.burgerMenuItemMore}
          onClick={() => setIsOpen(true)}
        >
          <ThreeDotsSvg className={style.burgerMenuItemMoreSvg} />
        </button>
        {isOpen && (
          <motion.ul
            ref={ulRef}
            style={{
              width: "100px",
              padding: "3px",
              borderRadius: "10px",
              backgroundColor: "red",
              zIndex: 3,
              position: "absolute",
              top: 0,
              left: -30,
            }}
            initial={{ translateY: 0, scale: 0 }}
            animate={{ translateY: 30, scale: 1 }}
            exit={{ translateY: 0, scale: 0 }}
            transition={{
              type: "tween",
              duration: 0.13,
            }}
          >
            <li>
              <button>change</button>
            </li>
            <li>
              <button onClick={() => deleteBoardById(el.id)}>delete</button>
            </li>
          </motion.ul>
        )}
      </div>
    </li>
  );
};
export default BurgerMenuItem;
