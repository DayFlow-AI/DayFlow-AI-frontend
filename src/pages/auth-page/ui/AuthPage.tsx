import SignInForm from "@/features/sign-in-form";
import style from "./AuthPage.module.css";
import { useState } from "react";
import SignUpForm from "@/features/sign-up-form";
import Loader from "@/shared/ui/message";

const AuthPage = () => {
  console.log("AuthPage rendered");

  const [mode, setMode] = useState<boolean>(false);
  const [isPending, setIsPending] = useState<boolean>(false);

  return (
    <div className={style.pageBackground}>
      {isPending && <Loader />}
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
        {!mode ? (
          <SignInForm setIsPending={setIsPending} />
        ) : (
          <SignUpForm setIsPending={setIsPending} />
        )}
      </div>
    </div>
  );
};

export default AuthPage;
