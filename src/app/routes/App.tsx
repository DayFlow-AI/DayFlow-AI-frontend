import { Route, Routes } from "react-router";
import AuthPage from "@/pages/auth-page";
import ProtectedRouter from "@/app/routes-provider";
import MainPage from "@/pages/main-page";
import { useQuery } from "@tanstack/react-query";
import { getUserData } from "@/shared/api";
import Loader from "@/shared/ui/loader";

function App() {
  const { data, isLoading } = useQuery({
    queryKey: ["user", "me"],
    queryFn: getUserData,
    retry: false,
    staleTime: Infinity,
  });

  if (isLoading) return <Loader />;

  return (
    <Routes>
      <Route
        element={
          <ProtectedRouter username={data?.username} email={data?.email} />
        }
      >
        <Route path={"/"} element={<MainPage />} />
      </Route>
      <Route path={"/auth"} element={<AuthPage />} />
      <Route path={"/auth/google"} element={<AuthPage />} />
    </Routes>
  );
}

export default App;
