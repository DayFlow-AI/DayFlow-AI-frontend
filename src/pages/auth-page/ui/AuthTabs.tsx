import style from "@/pages/auth-page/ui/AuthPage.module.css";

interface IAuthTabsProps {
  mode: boolean;
  setMode: (mode: (prev: boolean) => boolean) => void;
}

const AuthTabs = ({ mode, setMode }: IAuthTabsProps) => {
  return (
    <div className={style.formTabsBackground}>
      <div className={!mode ? style.sliderSignIn : style.sliderSignUp}></div>
      <button onClick={() => setMode((prev: boolean) => !prev)}>sign in</button>
      <button onClick={() => setMode((prev: boolean) => !prev)}>sign up</button>
    </div>
  );
};
export default AuthTabs;
