import style from "./MainPage.module.css";
import { useEffect } from "react";
import { useWebSocket } from "@/shared/lib";
import AnimatedGreeting from "@/pages/main-page/ui/AnimatedGreeting";
import { useUserDataStore } from "@/shared/api";

const MainPage = () => {
  const setIsSocketOpen = useWebSocket((state) => state.setIsSocketOpen);
  const setSocket = useWebSocket((state) => state.setSocket);
  const username = useUserDataStore((state) => state.userName);

  useEffect(() => {
    const socket = new WebSocket("wss://api.kirirpy.tech/ws/1");

    socket.onopen = () => {
      setIsSocketOpen(true);
      socket.send(JSON.stringify({ mode: "get_state" }));
      console.log(socket);
    };
    socket.onmessage = (msg) => {
      console.log(msg);
    };
    socket.onclose = () => {
      setIsSocketOpen(false);
    };
    socket.onerror = (error) => {
      console.error(error);
    };

    setSocket(socket);

    return () => {
      socket.close();
      setSocket(null);
      setIsSocketOpen(false);
    };
  }, [setSocket, setIsSocketOpen]);

  return (
    <div className={style.mainPage}>
      <AnimatedGreeting username={username} />
    </div>
  );
};

export default MainPage;
