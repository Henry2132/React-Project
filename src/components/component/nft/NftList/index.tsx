import { Copy, Upload } from "lucide-react";
import { Icon } from "../../Icon";
import ava from "../../../../images/image 175.png";
import { Button } from "../../Button";
import { useState } from "react";
import { Input } from "../../Input";

const NftList = () => {
  const nftList = [1, 2, 3];
  const [openMint, setMint] = useState(false);
  return (
    <div className="m-24 p-6">
      <div className="bg-white rounded-lg p-6 flex flex-row justify-between font-medium">
        <span>NFT</span>
        <ul className="flex flex-row gap-24 text-[#787575]">
          <li>% of Supply</li>
          <li className="mr-6">Mint Progress</li>
          <li className="mr-1">Action</li>
        </ul>
      </div>
      <div className="bg-white p-6 mt-4">
        <ul className="space-y-4">
          {nftList.map((i) => (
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
                <ul className="flex flex-row gap-16">
                  <li className="mr-10 mt-4">100%</li>
                  <li className="mt-6">
                    <div className="rounded-lg w-40 h-2 bg-[#009E99]"></div>
                  </li>
                  <li className="mt-2">
                    <Button
                      onClick={() => setMint(true)}
                      className="border-[#009E99] border rounded-full px-6 text-[#009E99]"
                    >
                      Mint
                    </Button>
                    {openMint && (
                      <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50 font-centra">
                        <div className="bg-white rounded-lg shadow-lg p-4 w-96 relative">
                          <Button
                            onClick={() => setMint(false)}
                            className="absolute top-2 -right-2 px-8 pb-0"
                          >
                            ✕
                          </Button>
                          <h3 className=" font-bold text-center text-black text-xl">
                            Sign in
                          </h3>
                          <form className="space-y-2 mt-2 ">
                            <div className="relative">
                              <Input
                                type="file"
                                className="opacity-0 absolute inset-0 w-full h-full cursor-pointer file:hidden"
                              />
                              <div className="border-2 border-dashed border-[#EBECEC] rounded-lg h-32 flex flex-col items-center justify-center text-center pointer-events-none">
                                <Icon icon={<Upload />} />
                                <p className="text-sm font-medium text-[#787575]">
                                  Drag and drop here to upload
                                </p>
                                <p className="text-xs text-[#787575] font-normal">
                                  png, .jpg, 1000x1000px
                                </p>
                              </div>
                            </div>

                            <div className="!mt-4">
                              <label className="block font-medium text-base">
                                Mint Fee
                              </label>

                              <div className="relative">
                                <Input placeholder="0.012" className="mt-0" />
                                <span className="absolute right-2 top-2">
                                  ZKN
                                </span>
                              </div>
                            </div>

                            <Button className="bg-[#009E99] text-white text-center !text-base rounded-full w-full !mt-4">
                              Mint
                            </Button>
                          </form>
                        </div>
                      </div>
                    )}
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

export default NftList;
