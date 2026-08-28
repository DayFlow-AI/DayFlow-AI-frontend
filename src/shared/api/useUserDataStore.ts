import { create } from "zustand";
import { persist } from "zustand/middleware";

interface State {
  userName: string;
  email: string;
  isGoogleAuthorized: boolean;
}
interface Actions {
  setData: (userName: string, email: string) => void;
  setGoogleAuthorized: (googleAuthorized: boolean) => void;
}

interface IAuthorizeState extends State, Actions {}

const useUserDataStore = create<IAuthorizeState>()(
  persist(
    (set) => ({
      email: "",
      userName: "",
      setData: (userName, email) => set(() => ({ userName, email })),
      setGoogleAuthorized: (bool) => set(() => ({ isGoogleAuthorized: bool })),
      isGoogleAuthorized: false,
    }),
    {
      name: "userData",
    },
  ),
);

export default useUserDataStore;
