import SignInForm from "../../../features/sign-in-form/ui";
import style from "./AuthPage.module.css";
import { useState } from "react";
import SignUpForm from "../../../features/sign-up-form/ui/SignUpForm.tsx";

const AuthPage = () => {
  const [mode, setMode] = useState<boolean>(false);
  return (
    <div className={style.pageBackground}>
      <div className={style.formContainer}>
        <div className={style.siteNameContainer}>
          <span className={style.siteName}>Day Flow</span>
        </div>
        <div className={style.formTabsBackground}>
          <div
            className={!mode ? style.sliderSignIn : style.sliderSignUp}
          ></div>
          <button onClick={() => setMode((prev) => !prev)}>sign in</button>
          <button onClick={() => setMode((prev) => !prev)}>sign up</button>
        </div>
        {!mode ? <SignInForm /> : <SignUpForm />}
      </div>
    </div>
  );
};

export default AuthPage;
