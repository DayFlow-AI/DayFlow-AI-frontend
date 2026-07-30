import { Navigate, Outlet } from "react-router";
import type IToken from "../../shared/model/token";

const ProtectedRouter = ({ token }: IToken) => {
  console.log(token);
  return token ? <Outlet /> : <Navigate to={"/auth"} replace />;
};
export default ProtectedRouter;
