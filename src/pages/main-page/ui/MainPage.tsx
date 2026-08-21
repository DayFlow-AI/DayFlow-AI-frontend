import BurgerMenu from "@/widgets/burger-menu";
import style from "./MainPage.module.css";

const MainPage = () => {
  return (
    <div className={style.mainPage}>
      <BurgerMenu />
    </div>
  );
};

export default MainPage;
