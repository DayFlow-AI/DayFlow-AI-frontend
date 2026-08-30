import SignInForm from "@/features/sign-in-form";
import style from "./AuthPage.module.css";
import { useEffect, useState } from "react";
import SignUpForm from "@/features/sign-up-form";
import Loader from "@/shared/ui/loader";
import Message from "@/shared/ui/message";
import { AnimatePresence } from "motion/react";
import { useNavigate, useSearchParams } from "react-router";
import getGoogleData from "@/pages/auth-page/api/getGoogleData.ts";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import AnimatedTitle from "@/shared/ui/animated-title";
import { useUserDataStore } from "@/shared/api";
import { GoogleSvg } from "@/shared/ui/svg";

const AuthPage = () => {
  const [mode, setMode] = useState<boolean>(false);
  const [isPending, setIsPending] = useState<boolean>(false);
  const [message, setMessage] = useState<string | undefined>("");
  const [poolStatus, setPoolStatus] = useState<boolean>(false);
  const setGoogle = useUserDataStore((state) => state.setGoogleAuthorized);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  useEffect(() => {
    let msg: any;
    if (message) {
      msg = setTimeout(() => {
        setMessage(undefined);
      }, 2000);
    }
    return () => {
      clearTimeout(msg);
    };
  }, [message]);

  const googleLogin = () => {
    const params = new URLSearchParams();
    params.append("client_id", import.meta.env.VITE_CLIENT_ID);
    params.append("scope", "openid email profile");
    params.append("redirect_uri", import.meta.env.VITE_REDIRECT_URI);
    params.append("response_type", "code");
    params.append("access_type", "offline");
    params.append("prompt", "consent");
    window.location.href = `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
  };
  useEffect(() => {
    if (!poolStatus) return;
    setGoogle(true);
    setMessage("Redirecting...");
    const timeOut = setInterval(async () => {
      await queryClient
        .invalidateQueries({ queryKey: ["user", "me"] })
        .then(() => {
          const status = queryClient.getQueryState(["user", "me"]);
          if (status?.status === "success") {
            setPoolStatus(false);
            navigate("/", { replace: true });
            return;
          }
        });
    }, 2000);
    return () => clearInterval(timeOut);
  }, [poolStatus]);

  const mutation = useMutation({
    mutationKey: ["oauth", "google"],
    mutationFn: (code: string | null) => getGoogleData(code),
    onSuccess: async () => {
      setPoolStatus(true);
    },
    onError: () => {
      navigate("/auth");
    },
  });

  useEffect(() => {
    const sendCode = async () => {
      if (searchParams.has("code")) {
        navigate(location.pathname, { replace: true });
        const code = searchParams.get("code");
        await mutation.mutateAsync(code);
      }
    };
    sendCode();
  }, [searchParams]);

  return (
    <div className={style.pageBackground}>
      {isPending && <Loader />}
      {!message ? (
        <div className={style.formContainer}>
          <section className={style.UpperSection}>
            <div className={style.siteNameContainer}>
              <AnimatedTitle />
            </div>
            <div className={style.formTabsBackground}>
              <div
                className={!mode ? style.sliderSignIn : style.sliderSignUp}
              ></div>
              <button onClick={() => setMode((prev) => !prev)}>sign in</button>
              <button onClick={() => setMode((prev) => !prev)}>sign up</button>
            </div>
          </section>
          <section className={style.LowerSection}>
            <AnimatePresence>
              {!mode ? (
                <SignInForm
                  setMessage={setMessage}
                  setIsPending={setIsPending}
                />
              ) : (
                <SignUpForm
                  setMessage={setMessage}
                  setIsPending={setIsPending}
                />
              )}
            </AnimatePresence>

            <button className={style.GoogleButton} onClick={googleLogin}>
              <div>
                <GoogleSvg className={style.GoogleSVG} />
              </div>
            </button>
          </section>
        </div>
      ) : null}

      <AnimatePresence>
        {message && <Message message={message} />}
      </AnimatePresence>
    </div>
  );
};

export default AuthPage;
