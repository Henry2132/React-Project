
import { Button } from "../component/Button";
import { Home, MenuIcon } from "lucide-react";
import { useState } from "react";

import LeftMenuLists from "../component/left-menu-lists";
const LeftMenu = () => {
  const [isMenuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="fixed top-4 -left-2 z-[999] md:hidden">
        <Button onClick={() => setMenuOpen(!isMenuOpen)} className="!pb-0">
          <MenuIcon />
        </Button>
      </div>
      <div className=" fixed h-screen w-52 bg-white z-40 hidden md:flex flex-col ">
        <LeftMenuLists />
      </div>
      {isMenuOpen && (
        <div className=" fixed h-screen w-52 bg-white z-50 flex-col md:hidden">
          <LeftMenuLists />
        </div>
      )}
    </>
  );
};

export default LeftMenu;
