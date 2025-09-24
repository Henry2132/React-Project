import { Copy } from "lucide-react";
import { Icon } from "../../component/Icon";
import cat from "../../../images/cat.png";
import { Button } from "../../component/Button";

const TokenList = () => {
  return (
    <div className="p-6 w-full flex flex-col">
      <div className="bg-white h-14 rounded-lg font-satoshi flex flex-row justify-between items-center gap-2 px-4 py-2">
        <span className="font-medium text-base">Tokens</span>
        <ul className="grid grid-cols-4 text-[#787575] font-medium text-base gap-14">
          <li>Balance</li>
          <li>% of Supply</li>
          <li>Mint Progress</li>
          <li>Action</li>
        </ul>
      </div>
      <div className="bg-white mt-4 p-4 w-full rounded-lg">
        <ul className="space-y-4 font-satoshi">
          {[1, 2, 3, 4].map((i) => (
            <li
              key={i}
              className="flex items-center justify-between border-b pb-4"
            >
              <div className="flex items-center gap-4">
                <div className=" flex items-center justify-center text-xl">
                  <img
                    src={cat}
                    alt="no"
                    className="w-12 h-12 rounded-full object-cover"
                  />
                </div>
                <div>
                  <div className="flex gap-2">
                    <h4 className="font-medium text-gray-800">Good man</h4>
                    <span className="font-normal text-base text-[#787575]">
                      GM
                    </span>
                  </div>
                  <div className="flex gap-1">
                    <p className="text-xs text-gray-500 font-normal">
                      0x4eb697...ADfB2A
                    </p>
                    <Icon icon={<Copy size={16}></Copy>} />
                  </div>
                </div>
              </div>
              <div>
                <ul className="grid grid-cols-4 text-[#787575] font-medium text-base text-center">
                  <li>200</li>
                  <li>100%</li>
                  <li className="mt-2">
                    <div className="w-40 h-2  bg-[#009E99] rounded-full"></div>
                  </li>
                  <li>
                    <Button className="text-[#009E99] !border-[#009E99] border rounded-full w-7 h-7">
                      Mint
                    </Button>
                  </li>
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TokenList;
