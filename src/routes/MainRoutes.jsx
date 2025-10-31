import { Route, Routes } from "react-router-dom";
import { routes } from "../constants/common";

const MainRoutes = () => {
  return (
    <Routes>
      {routes.map((item, index) => (
        <Route key={index} path={item.link} element={item.element} />
      ))}
    </Routes>
  );
};

export default MainRoutes;
