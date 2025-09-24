import { Outlet } from "react-router-dom";
import LeftMenu from "../left-menu";

const Layout = () => {
  return (
    <div className="bg-[#F5F5F5] min-h-screen flex">
      <aside className="w-52 bg-white shadow-md">
        <LeftMenu />
      </aside>
      <Outlet />
    </div>
  );
};

export default Layout;
