import { Button } from "../ui/button";
import ava from "../../images/image 175.png";
import { Copy } from "lucide-react";
import { Icon } from "../ui/icon";

const DashBoard = () => {
  const listProfile = [1,2,3];
  return (
    <div className="flex flex-col gap-2 font-centra">
      <div className="flex gap-2">
        <div className="bg-white rounded-lg w-96 h-20 px-6 py-4 ">
          <p className="text-[#787575]">Total Token</p>
          <p>0</p>
        </div>
        <div className="bg-white rounded-lg w-96 h-20 px-6 py-4">
          <p className="text-[#787575]">Total NFTs</p>
          <p>0</p>
        </div>
      </div>
      <div className="bg-white rounded-lg p-5">
        <div className="mb-4">
          <Button className="mr-1 text-[#787575] bg-transparent pl-0 border-0 shadow-none hover:bg-[#F5FBFB]">
            Token
          </Button>
          <Button className="text-[#787575] bg-transparent shadow-none hover:bg-[#F5FBFB]">
            NFTs
          </Button>
        </div>
        <div className="flex flex-row mb-4">
          <span>NFT</span>
          <div className="ml-auto flex flex-row text-right gap-12">
            <span>% of Supply</span>
            <span>Total of Supply</span>
          </div>
        </div>
        <ul className="space-y-4">
          {listProfile.map((i) => (
            <li
              key={i}
              className="flex items-center justify-between border-b pb-4"
            >
              <div className="flex items-center gap-4">
                <div className=" flex items-center justify-center text-xl">
                  <img
                    src={ava}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-medium text-gray-800">Tropolis Club</h4>
                  <div className="flex gap-1">
                    <p className="text-xs text-gray-500 font-normal">
                      0x4eb697...ADfB2A
                    </p>
                    <Icon icon={<Copy size={16}></Copy>} />
                  </div>
                </div>
              </div>
              <div className="flex flex-row font-medium text-base">
                <span className="mr-28 "> 100%</span>
                <span className="mr-8"> 200</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default DashBoard;
