import { Navigate, Outlet } from "react-router";
import type IUserData from "@/shared/model";
import BurgerMenu from "@/widgets/burger-menu";
import { useQuery } from "@tanstack/react-query";
import type IBoardResponse from "@/app/model";
import getBoards from "@/app/api/getBoards.ts";

const ProtectedRouter = (data: IUserData) => {
  const burgerItemList = useQuery<IBoardResponse[]>({
    queryKey: ["user", "boards"],
    queryFn: getBoards,
    retry: false,
    staleTime: Infinity,
  });
  return data.email != undefined && data.username != undefined ? (
    <>
      <BurgerMenu chats={burgerItemList.data ?? []} />
      <Outlet />
    </>
  ) : (
    <Navigate to={"/auth"} replace />
  );
};
export default ProtectedRouter;
