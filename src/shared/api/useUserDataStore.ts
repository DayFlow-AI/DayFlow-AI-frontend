import { create } from "zustand";
import { persist } from "zustand/middleware";

interface State {
  userName: string;
  email: string;
}
interface Actions {
  setData: (userName: string, email: string) => void;
}

interface IAuthorizeState extends State, Actions {}

const useUserDataStore = create<IAuthorizeState>()(
  persist(
    (set) => ({
      email: "",
      userName: "",
      setData: (userName, email) => set(() => ({ userName, email })),
    }),
    {
      name: "userData",
    },
  ),
);

export default useUserDataStore;
