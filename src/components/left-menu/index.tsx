import { Icon } from "../ui/icon";
import token from "../../images/Icon.png";
import NFT from "../../images/nft.png";
import X from "../../images/1709286297038_twitter.svg fill.png";
import tele from "../../images/Tele.png";
import { Button } from "../component/Button";
import { Home, MenuIcon } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
const LeftMenu = () => {
  const [openToken, setToken] = useState(false);
  const [openNFT, setNFT] = useState(false);
  const [active, setActive] = useState("");
  const tokenList = [
    {
      name: "Token Creator",
      path: "tokencreator",
    },
    {
      name: "Token List",
      path: "tokenlist",
    },
  ];
  const nftLinks = [
    {
      name: "NFT Collection",
      path: "nftcollection",
    },
    {
      name: "NFT",
      path: "nftlist",
    },
  ];

  const [isMenuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="fixed top-4 -left-2 z-50 md:hidden">
        <Button onClick={() => setMenuOpen(!isMenuOpen)}>
          <MenuIcon />
        </Button>
      </div>

      <div className=" fixed h-screen w-52 bg-white z-40 hidden md:flex flex-col ">
        <div className="p-5 border border-solid border-[#EBECEC] flex justify-center">
          <Link
            className="text-[#00706E] cursor-pointer mt-1 text-center"
            to={"/profile"}
            onClick={() => setActive("")}
          >
            AVW3
          </Link>
        </div>

        <div className="flex flex-col justify-between flex-grow px-5 py-6 font-centra mt-2">
          <ul className="space-y-2">
            <li>
              <a className="flex items-center gap-2 ">
                <Icon
                  className="text-black text-base mb-1"
                  icon={<Home size={16} />}
                />
                Dashboard
              </a>
            </li>
            <li>
              <Button
                className="flex items-center gap-2 px-0"
                size="token"
                onClick={() => setToken(!openToken)}
              >
                <Icon
                  icon={<img src={token} className="object-cover " />}
                  size={"wh"}
                />
                Token
              </Button>
              {openToken && (
                <div className="mt-2 bg-white border-l border-gray w-full ml-2">
                  <ul className="flex flex-col gap-4 ml-2 text-sm ">
                    <li>
                      {tokenList.map((item) => (
                        <Link
                          to={item.path}
                          key={item.name}
                          className={`flex flex-col rounded-full mb-1 w-28 h-8 p-2 ${
                            active === item.name
                              ? "bg-[#009E99]"
                              : "bg-transparent"
                          }`}
                          onClick={() => setActive(item.name)}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </li>
                  </ul>
                </div>
              )}
            </li>

            <li>
              <Button
                className="flex  gap-2 !px-0"
                size="token"
                onClick={() => setNFT(!openNFT)}
              >
                <Icon
                  className="mb-1"
                  icon={<img src={NFT} className="object-cover" />}
                  size={"wh"}
                />
                NFT
              </Button>
              {openNFT && (
                <div className="mt-2 bg-white border-l border-gray w-full ml-2">
                  <ul className="flex flex-col gap-4 ml-2 text-sm ">
                    <li>
                      {nftLinks.map((item) => (
                        <Link
                          to={item.path}
                          key={item.name}
                          className={`flex flex-col rounded-full mb-1 w-28 h-8 p-2 ${
                            active === item.name
                              ? "bg-[#009E99]"
                              : "bg-transparent"
                          }`}
                          onClick={() => setActive(item.name)}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </li>
                  </ul>
                </div>
              )}
            </li>
          </ul>
          <ul className="space-y-2">
            <li>
              <a className="flex items-center gap-2">
                <Icon
                  icon={<img src={X} className="object-cover mb-1" />}
                  size={"wh"}
                />
                Twitter / X
              </a>
            </li>
            <li>
              <a className="flex items-center gap-2">
                <Icon
                  icon={<img src={tele} className="object-cover mb-1" />}
                  size={"wh"}
                />
                Telegram
              </a>
            </li>
          </ul>
        </div>
      </div>
      {isMenuOpen && (
        <div className=" fixed h-screen w-52 bg-white z-50 flex-col inset-0  md:hidden">
          <div className="p-5 pb-2 border border-solid border-[#EBECEC] flex justify-between items-center">
          <Button onClick={() => setMenuOpen(false)} className="!py-0 mt-1 !px-0">
            <MenuIcon />
          </Button>
            <Link
              className="text-[#00706E] cursor-pointer text-center text-sm"
              to={"/profile"}
              onClick={() => setActive("")}
            >
              AVW3
            </Link>
          </div>

          <div className="flex flex-col justify-between flex-grow px-5 py-6 font-centra mt-2">
            <ul className="space-y-2">
              <li>
                <a className="flex items-center gap-2 ">
                  <Icon
                    className="text-black text-base mb-1"
                    icon={<Home size={16} />}
                  />
                  Dashboard
                </a>
              </li>
              <li>
                <Button
                  className="flex items-center gap-2 px-0"
                  size="token"
                  onClick={() => setToken(!openToken)}
                >
                  <Icon
                    icon={<img src={token} className="object-cover " />}
                    size={"wh"}
                  />
                  Token
                </Button>
                {openToken && (
                  <div className="mt-2 bg-white border-l border-gray w-full ml-2">
                    <ul className="flex flex-col gap-4 ml-2 text-sm ">
                      <li>
                        {tokenList.map((item) => (
                          <Link
                            to={item.path}
                            key={item.name}
                            className={`flex flex-col rounded-full mb-1 w-28 h-8 p-2 ${
                              active === item.name
                                ? "bg-[#009E99]"
                                : "bg-transparent"
                            }`}
                            onClick={() => setActive(item.name)}
                          >
                            {item.name}
                          </Link>
                        ))}
                      </li>
                    </ul>
                  </div>
                )}
              </li>

              <li>
                <Button
                  className="flex  gap-2 !px-0"
                  size="token"
                  onClick={() => setNFT(!openNFT)}
                >
                  <Icon
                    className="mb-1"
                    icon={<img src={NFT} className="object-cover" />}
                    size={"wh"}
                  />
                  NFT
                </Button>
                {openNFT && (
                  <div className="mt-2 bg-white border-l border-gray w-full ml-2">
                    <ul className="flex flex-col gap-4 ml-2 text-sm ">
                      <li>
                        {nftLinks.map((item) => (
                          <Link
                            to={item.path}
                            key={item.name}
                            className={`flex flex-col rounded-full mb-1 w-28 h-8 p-2 ${
                              active === item.name
                                ? "bg-[#009E99]"
                                : "bg-transparent"
                            }`}
                            onClick={() => setActive(item.name)}
                          >
                            {item.name}
                          </Link>
                        ))}
                      </li>
                    </ul>
                  </div>
                )}
              </li>
            </ul>
            <ul className="space-y-2">
              <li>
                <a className="flex items-center gap-2">
                  <Icon
                    icon={<img src={X} className="object-cover mb-1" />}
                    size={"wh"}
                  />
                  Twitter / X
                </a>
              </li>
              <li>
                <a className="flex items-center gap-2">
                  <Icon
                    icon={<img src={tele} className="object-cover mb-1" />}
                    size={"wh"}
                  />
                  Telegram
                </a>
              </li>
            </ul>
          </div>
        </div>
      )}
    </>
  );
};

export default LeftMenu;
