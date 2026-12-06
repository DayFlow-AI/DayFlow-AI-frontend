import { Route, Routes } from "react-router";
import AuthPage from "@/pages/auth-page";
import ProtectedRouter from "@/app/routes-provider";
import MainPage from "@/pages/main-page";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getUserData, refreshToken } from "@/shared/api";
import Loader from "@/shared/ui/loader";

function App() {
  const queryClient = useQueryClient();
  const { data, isLoading, isError } = useQuery({
    queryKey: ["user", "me"],
    queryFn: getUserData,
    retry: false,
    staleTime: Infinity,
  });

  if (isLoading) return <Loader />;

  if (isError) {
    refreshToken().then(() => {
      queryClient.invalidateQueries({ queryKey: ["user", "me"] });
    });
    console.log("refetching....");
  }

  return (
    <>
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
    </>
  );
}

export default App;
