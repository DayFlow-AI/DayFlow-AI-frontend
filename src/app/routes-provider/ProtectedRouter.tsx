import { Navigate, Outlet } from "react-router";
import type IUserData from "@/shared/model";

const ProtectedRouter = (data: IUserData) => {
  return data.email != undefined && data.username != undefined ? (
    <Outlet />
  ) : (
    <Navigate to={"/auth"} replace />
  );
};
export default ProtectedRouter;
