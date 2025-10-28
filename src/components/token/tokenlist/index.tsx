import { ArrowLeft, ArrowRight, Copy } from "lucide-react";
import { Icon } from "../../component/Icon";
import { Button } from "../../component/Button";
import { useEffect, useState } from "react";
import { Input } from "../../component/Input";

import { TokenListDetails } from "../../../interface/tokenlist";
import { getTokenList } from "../../../services/token/token.service";

const TokenList = () => {
  const [openMint, setMint] = useState(false);
  const [openPopUp, setPopUp] = useState<TokenListDetails | null>(null);
  const [tokenList, setListTokenData] = useState<TokenListDetails[]>([]);
  const imgLink = "http://localhost:5035";
  const [page, setPage] = useState(1);
  const [totalPage,setTotalPage] = useState(0);
  const [limitPage,setLimitPage] = useState(10);
  useEffect(() => {
    const displayTokenList = async () => {
      try {
        const res = await getTokenList(page);
        setListTokenData(res.data);
        setTotalPage(res.pagination.total);
        setLimitPage(res.data.pagination.limit);
        console.log("Get token list success:", res);
      } catch (error) {
        console.log(" Error Get token list :", error);
      }
    };
    displayTokenList();
  }, [page]);

  return (
    <div className="p-6 w-full flex flex-col mt-20">
      <div className="p-6">
        <div className="bg-white h-14 rounded-lg font-satoshi flex flex-row justify-between items-center gap-2 px-4 py-2">
          <span className="font-medium text-base">Tokens</span>
          <ul className="grid grid-cols-4 text-[#787575] font-medium text-base gap-14">
            <li className="ml-5">Balance</li>
            <li>% of Supply</li>
            <li className="mr-3">Mint Progress</li>
            <li className="ml-3">Action</li>
          </ul>
        </div>
        <div className="bg-white mt-4 p-4 w-full rounded-lg">
          <ul className="space-y-4 font-satoshi">
            {tokenList.map((token) => (
              <li
                key={token._id}
                className="flex items-center justify-between border-b pb-4"
              >
                <div className="flex items-center gap-4">
                  <div className=" flex items-center justify-center text-xl">
                    <Button onClick={() => setPopUp(token)}>
                      <img
                        src={`${imgLink}${token.image}`}
                        alt="cat"
                        className="w-12 h-12 rounded-full object-cover"
                      />
                    </Button>
                    {openPopUp && (
                      <div className="fixed inset-0 bg-black bg-opacity-20 flex items-center justify-center z-50 font-centra">
                        <div className="bg-white rounded-lg shadow-lg p-4 w-96 relative">
                          <Button
                            onClick={() => setPopUp(null)}
                            className="absolute top-2 -right-0.5 px-8 pb-0"
                          >
                            ✕
                          </Button>
                          <h3 className=" font-bold text-center text-black text-xl mb-2">
                            {openPopUp.name.toUpperCase()} Token
                          </h3>
                          <form className="space-y-2 text-black">
                            <div>
                              <p className="font-medium text-base text-left">
                                Name
                              </p>
                              <Input
                                type="text"
                                placeholder="10"
                                value={openPopUp.name}
                                disabled
                              />
                            </div>
                            <div>
                              <p className="font-medium text-base text-left">
                                Balance
                              </p>

                              <Input
                                type="text"
                                placeholder="0.012"
                                value={openPopUp.symbol}
                                disabled
                              />
                            </div>
                          </form>
                        </div>
                      </div>
                    )}
                  </div>
                  <div>
                    <div className="flex gap-2">
                      <h4 className="font-medium text-gray-800">
                        {token.name}
                      </h4>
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
                    <li>{token.symbol}</li>
                    <li>{token.supply}%</li>
                    <li className="mt-2">
                      <div className="w-40 h-2  bg-[#009E99] rounded-full"></div>
                    </li>
                    <li>
                      <Button
                        onClick={() => setMint(true)}
                        className="text-[#009E99] !border-[#009E99] border rounded-full w-7 h-7 -mt-2"
                      >
                        Mint
                      </Button>
                      {openMint && (
                        <div className="fixed inset-0 bg-black bg-opacity-20 flex items-center justify-center z-50 font-centra">
                          <div className="bg-white rounded-lg shadow-lg p-4 w-96 relative">
                            <Button
                              onClick={() => setMint(false)}
                              className="absolute top-2 -right-0.5 px-8 pb-0"
                            >
                              ✕
                            </Button>
                            <h3 className=" font-bold text-center text-black text-xl mb-2">
                              Goodman Token
                            </h3>
                            <form className="space-y-2 text-black">
                              <div>
                                <p className="font-medium text-base text-left">
                                  Amount Per Mint
                                </p>
                                <Input type="number" placeholder="10" />
                              </div>
                              <div>
                                <p className="font-medium text-base text-left">
                                  Mint Fee
                                </p>
                                <div className="relative">
                                  <Input type="text" placeholder="0.012" />
                                  <span className="absolute right-2 top-2 text-[#787575] font-normal">
                                    ZKN
                                  </span>
                                </div>
                              </div>

                              <Button className="w-full p-4 !mt-4 rounded-full bg-[#009E99] text-white">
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
        <div className="flex gap-2 mt-4">
          <button
            className="px-3 py-1 border rounded bg-white"
            onClick={() => (page === 1 ? page : setPage(page - 1))}
          >
            <ArrowLeft />
          </button>
          <span>Page</span>
          <button className="px-3 py-1 border rounded bg-white" onClick={()=>{if(page >= Math.ceil(totalPage/limitPage) ){
            page
          }else{
            setPage(page+1)
          }}}>
            <ArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TokenList;
