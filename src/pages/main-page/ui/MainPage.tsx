import BurgerMenu from "@/widgets/burger-menu";
import style from "./MainPage.module.css";
import AnimatedGreeting from "@/pages/main-page/ui/AnimatedGreeting";
import { useUserDataStore } from "@/shared/api";
import { useEffect } from "react";

const MainPage = () => {
  const username = useUserDataStore((state) => state.userName);

  useEffect(() => {
    const ws = new WebSocket("ws://172.30.88.250:8000/ws");
    ws.onopen = function () {
      console.log("Websocket connection opened");

      ws.send(JSON.stringify({ message: "ping" }));
      ws.onmessage = (msg) => {
        console.log("received message", msg.data);
      };
    };

    return () => {
      ws.close();
    };
  }, []);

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
