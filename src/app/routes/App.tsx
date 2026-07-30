import { Route, Routes } from "react-router";
import AuthPage from "../../pages/auth-page/ui";
import ProtectedRouter from "../providers";

function App() {
  return (
    <Routes>
      <Route element={<ProtectedRouter token={null} />}>
        <Route path={"/"} element={<div>MainPage</div>} />
      </Route>
      <Route path={"/auth"} element={<AuthPage />} />
    </Routes>
  );
}

export default App;
