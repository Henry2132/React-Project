import { Outlet } from "react-router-dom";
import LeftMenu from "../left-menu";
import MenuSideBar from "../menu-sidebar";

const Layout = () => {
  return (
    <div className="bg-[#F5F5F5] min-h-screen flex">
      <div>
        <aside className="w-52 bg-white shadow-md">
          <LeftMenu />
        </aside>
      </div>
      <div className="flex flex-col flex-1 min-w-0">
        <section className="fixed w-5/6 z-50">
          <MenuSideBar />
        </section>
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
