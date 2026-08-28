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
                <svg
                  className={style.GoogleSVG}
                  width="800px"
                  height="800px"
                  viewBox="0 0 48 48"
                  id="b"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="m31.6814,34.8868c-1.9155,1.29-4.3586,2.0718-7.2514,2.0718-5.59,0-10.3395-3.7723-12.04-8.8541v-.0195c-.43-1.29-.6841-2.6582-.6841-4.085s.2541-2.795.6841-4.085c1.7005-5.0818,6.45-8.8541,12.04-8.8541,3.1664,0,5.9809,1.0945,8.2286,3.2055l6.1568-6.1568c-3.7332-3.4791-8.5805-5.6095-14.3855-5.6095-8.4045,0-15.6559,4.8277-19.1936,11.8641-1.4659,2.8927-2.3064,6.1568-2.3064,9.6359s.8405,6.7432,2.3064,9.6359v.0195c3.5377,7.0168,10.7891,11.8445,19.1936,11.8445,5.805,0,10.6718-1.9155,14.2291-5.1991,4.0655-3.7527,6.4109-9.2645,6.4109-15.8123,0-1.5245-.1368-2.9905-.3909-4.3977h-20.2491v8.3264h11.5709c-.5082,2.6777-2.0327,4.945-4.3195,6.4695h0Z" />
                </svg>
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
