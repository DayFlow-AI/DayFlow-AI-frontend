import SignInForm from "../../../features/sign-in-form/ui";
import style from "./AuthPage.module.css";

const AuthPage = () => {
  return (
    <div className={style.pageBackground}>
      <div className={style.formContainer}>
        <div className={style.siteNameContainer}>
          <span className={style.siteName}>Day Flow</span>
        </div>
        <SignInForm />
      </div>
    </div>
  );
};

export default AuthPage;
