import { create } from "zustand";

interface state {
  socket: WebSocket | null;
  isSocketOpen: boolean;
}
interface action {
  setSocket: (socket: WebSocket) => void;
  setIsSocketOpen: (isOpen: boolean) => void;
}

interface IWebSocket extends state, action {}

const useWebSocket = create<IWebSocket>()((set) => ({
  socket: null,
  isSocketOpen: false,
  setIsSocketOpen: (isOpen: boolean) => set({ isSocketOpen: isOpen }),
  setSocket: (socket: WebSocket) => set({ socket: socket }),
}));
export default useWebSocket;
