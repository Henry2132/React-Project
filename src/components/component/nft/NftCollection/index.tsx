import { Button } from "../../Button";
import { Input } from "../../Input";

const Nftcollection = () => {
  return (
    <div className="p-6 pb-0 m-24">
      <div className="bg-white rounded-lg py-10 px-5 w-[852px]">
        <h3 className="text-center text-2xl">Create NFT Collection</h3>
        <form className="space-y-2 mt-8 font-centra">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <div className="flex gap-1">
                <span className="text-[#FF3333]">*</span>
                <label className="block font-medium text-base"> Name</label>
              </div>
              <Input
                type="text"
                placeholder="Ex: Zoken"
                className="w-80 h-12 border rounded-lg px-4 py-2 mt-1 placeholder:text-[#ABA8A1]"
              />
              <p className="text-xs text-[#787575] mt-1">
                Max 32 characters in your name
              </p>
            </div>
            <div>
              <div className="flex gap-1">
                <span className="text-[#FF3333]">*</span>
                <label className="block font-medium text-base"> Symbol</label>
              </div>
              <Input
                type="text"
                placeholder="Ex: ZKN"
                className="w-full h-12 border rounded px-4 py-2 mt-1 placeholder:text-[#ABA8A1]"
              />
              <p className="text-xs text-[#787575] mt-1">
                Max 8 characters in your symbol
              </p>
            </div>
            <div>
              <div className="flex gap-1">
                <span className="text-[#FF3333]">*</span>
                <label className="block font-medium text-base">
                  Amount per mint
                </label>
              </div>
              <Input
                type="number"
                placeholder="6"
                className="!w-[813px] h-12 placeholder:text-[#ABA8A1] border rounded px-4 py-2 mt-1"
              />
              <p className="text-xs text-[#787575] mt-1">
               Most token use 10B
              </p>
            </div>
          </div>
            <Button className="bg-[#009E99] !h-14 text-white text-center rounded-full w-full !mt-8">Create</Button>
        </form>
      </div>
    </div>
  );
};

export default Nftcollection;
