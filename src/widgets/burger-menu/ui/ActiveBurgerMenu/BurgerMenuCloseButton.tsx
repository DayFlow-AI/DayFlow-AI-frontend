import style from "@/widgets/burger-menu/ui/BurgerMenu.module.css";
import { BurgerCloseSvg } from "@/shared/ui/svg";

interface IBurgerMenuCloseButtonProps {
  setShow: (value: boolean) => void;
  setProfile: (value: boolean) => void;
  setIsAdd: (isAdd: boolean) => void;
}

const BurgerMenuCloseButton = ({
  setShow,
  setIsAdd,
  setProfile,
}: IBurgerMenuCloseButtonProps) => {
  return (
    <button
      className={style.burgerMenuCloseButton}
      onClick={() => {
        setShow(false);
        setProfile(false);
        setIsAdd(false);
      }}
    >
      <BurgerCloseSvg className={style.burgerMenuCloseButtonSVG} />
    </button>
  );
};
export default BurgerMenuCloseButton;
