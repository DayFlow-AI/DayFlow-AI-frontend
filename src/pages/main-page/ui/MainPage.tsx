import BurgerMenu from "@/widgets/burger-menu";
import style from "./MainPage.module.css";
import AnimatedGreeting from "@/pages/main-page/ui/AnimatedGreeting";
import { useUserDataStore } from "@/shared/api";


const MainPage = () => {
  const username = useUserDataStore((state) => state.userName);



  return (
    <div className={style.mainPage}>
      <div className={"PageContainer"}>
        <BurgerMenu />
        <main className={style.mainSection}>
          <AnimatedGreeting username={username} />
        </main>
      </div>
    </div>
  );
};

export default MainPage;
