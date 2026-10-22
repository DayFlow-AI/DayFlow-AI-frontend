import BurgerMenu from "@/widgets/burger-menu";
import style from "./MainPage.module.css";
import { useUserDataStore } from "@/shared/api";
import { useEffect, useRef, useState } from "react";
import { AddTaskSvg } from "@/shared/ui/svg";
import CanvaStage from "@/pages/main-page/ui/CanvaStage";
import ModalTask from "@/pages/main-page/ui/ModalTask";
import { useWebSocket } from "@/shared/lib";

const MainPage = () => {
  const [modal, setModal] = useState<boolean>(false);
  const [pos, setPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [draggable, setDraggable] = useState<boolean>(true);
  const username = useUserDataStore((state) => state.userName);
  const menuRef = useRef<HTMLUListElement>(null);
  const { socket, setIsSocketOpen, setSocket } = useWebSocket();

  const handleRightClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (modal) {
      return;
    }
    if (!menuRef.current) return;
    const menuWidth = 100;
    const menuHeight = 100;
    const x = Math.min(e.pageX, window.innerWidth - menuWidth);
    const y = Math.min(e.pageY, window.innerHeight - menuHeight);
    menuRef.current.style.top = `${y}px`;
    menuRef.current.style.left = `${x}px`;
    menuRef.current.style.display = "block";
  };
  const handleModalWindow = (e: React.MouseEvent<HTMLLIElement>) => {
    e.stopPropagation();
    setPos({
      x: Math.max(0, Math.min(e.clientX, window.innerWidth - 300)),
      y: Math.max(0, Math.min(e.clientY, window.innerHeight - 400)),
    });
    if (menuRef.current) menuRef.current.style.display = "none";
    setModal(true);
  };

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        menuRef.current.style.display = "none";
      }
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);
  useEffect(() => {
    if (modal) {
      setDraggable(false);
    } else {
      setDraggable(true);
    }
  }, [modal]);

  useEffect(() => {
    setSocket(new WebSocket("ws://localhost:5173/ws/1"));
    if (!socket) return;
    socket.onopen = function () {
      setIsSocketOpen(true);
      socket.send(JSON.stringify({ mode: "get_state" }));
      socket.onmessage = (msg) => {
        console.log(msg);
      };
    };

    return () => {
      if (socket) {
        socket.close();
        setIsSocketOpen(false);
      }
    };
  }, []);

  return (
    <div className={style.mainPage} onContextMenu={handleRightClick}>
      <ModalTask isOpen={modal} setIsOpen={setModal} styles={pos} />
      <ul
        ref={menuRef}
        style={{
          position: "absolute",
          display: "none",
          backgroundColor: "wheat",
          width: "100px",
          height: "100px",
          borderRadius: "10px",
          listStyle: "none",
          zIndex: 1,
        }}
        className={style.contextMenu}
      >
        <li onClick={handleModalWindow}>
          <AddTaskSvg className={style.addTaskSvg} />
          Add task
        </li>
      </ul>
      <BurgerMenu />
      <CanvaStage username={username} draggable={draggable} />
    </div>
  );
};

export default MainPage;
