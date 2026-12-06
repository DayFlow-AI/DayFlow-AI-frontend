import style from "@/widgets/burger-menu/ui/BurgerMenu.module.css";
import { forwardRef } from "react";

interface BurgerMenuAddButtonProps {
  setIsAdd: (isAdd: boolean) => void;
}

const BurgerMenuAddButton = forwardRef<
  HTMLDivElement,
  BurgerMenuAddButtonProps
>(({ setIsAdd }, ref) => {
  return (
    <div ref={ref} className={style.burgerMenuAddBtnContainer}>
      <button className={style.burgerMenuAddBtn} onClick={() => setIsAdd(true)}>
        +
      </button>
    </div>
  );
});
export default BurgerMenuAddButton;
