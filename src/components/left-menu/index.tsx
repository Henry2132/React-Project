import { Icon } from "../ui/icon";
import token from "../../images/Icon.png";
import NFT from "../../images/nft.png";
import X from "../../images/1709286297038_twitter.svg fill.png";
import tele from "../../images/Tele.png";
const LeftMenu = () => {
  return (
    <div className="  h-screen w-52 bg-white z-50 flex flex-col ">
      <div className="p-5 border border-solid border-[#EBECEC] flex justify-center">
        <a className="text-[#00706E] cursor-pointer mt-1 text-center">AVW3</a>
      </div>

      <div className="flex flex-col justify-between flex-grow px-5 py-6">
        <ul className="space-y-2">
          <li>
            <a className="flex items-center gap-2">
              <Icon icon={<img src={token} className="object-cover" />} size={"wh"} />
              Token
            </a>
          </li>
          <li>
            <a className="flex items-center gap-2">
              <Icon icon={<img src={NFT} className="object-cover" />} size={"wh"} />
              NFT
            </a>
          </li>
        </ul>
        <ul className="space-y-2">
          <li>
            <a className="flex items-center gap-2">
              <Icon icon={<img src={X} className="object-cover" />}size={"wh"} />
              Twitter / X
            </a>
          </li>
          <li>
            <a className="flex items-center gap-2">
              <Icon icon={<img src={tele} className="object-cover" />}size={"wh"} />
              Telegram
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default LeftMenu;
