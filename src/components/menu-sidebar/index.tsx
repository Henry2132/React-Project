import { ChevronDown, LogOut, User } from "lucide-react";
import ava from "../../images/image 175.png";
import { useState } from "react";
import { Button } from "../ui/button";
import { useLocation, useNavigate } from "react-router-dom";
const MenuSideBar = () => {
  const [newOpen, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const getTitle = () => {
    switch (true) {
      case location.pathname.includes("/tokencreator"):
        return "Token Creator";

      case location.pathname.includes("/tokenlist"):
        return "Token List";

      case location.pathname.includes("/nftcollection"):
        return "NFT Creator";

      case location.pathname.includes("/nftlist"):
        return "NFT List";

      default:
        return "Profile";
    }
  };
  const handleSubmit = (e : React.FormEvent) =>{
    e.preventDefault();
    localStorage.removeItem("token");
    navigate("/home",{replace:true})

  }
  return (
    <nav className="bg-white px-6 py-4 border-b shadow-sm h-[70px] flex flex-row justify-between">
      <p className="text-2xl font-semibold">{getTitle()}</p>
      <div className="flex gap-3">
        <img src={ava} className="rounded-full object-cover h-10 w-10" />
        <div className="flex flex-row">
          <div>
            <p className=" text-xs text-black">0x4aq...gfr6j5lda</p>

            <span className="text-[#787575] font-semibold text-xs">
              200 ZKN
            </span>
          </div>
          <div>
            <Button
              className=" bg-transparent border-0 shadow-none text-[#787575] hover:bg-transparent"
              onClick={() => setOpen(!newOpen)}
            >
              <ChevronDown size={17} className="mt-1 ml-5" />
            </Button>
            {newOpen && (
              <div className="absolute right-0 mt-2 w-40 bg-white border rounded shadow-lg z-50">
                <ul>
                  <li className="px-4 py-2 hover:bg-[#F5FBFB] cursor-pointer flex items-center gap-2">
                    <Button className="bg-transparent hover:bg-transparent shadow-none text-black">
                      <User /> <span>Profile</span>
                    </Button>
                  </li>
                  <li className="px-4 py-2 hover:bg-[#F5FBFB] cursor-pointer flex items-center gap-2">
                    <form onSubmit={handleSubmit}>
                      <Button className="bg-transparent hover:bg-transparent shadow-none text-black">
                        <LogOut /> <span>Log out</span>
                      </Button>
                    </form>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default MenuSideBar;
