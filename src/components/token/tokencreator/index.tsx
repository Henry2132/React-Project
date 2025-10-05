import React, { useState } from "react";
import { Input } from "../../component/Input";
import tele from "../../../images/telegram.png";
import group from "../../../images/Group.png";
import discord from "../../../images/discord.png";

import { Icon } from "../../component/Icon";
import { Button } from "../../component/Button";
import { Upload } from "lucide-react";
import Token from "../../../interface/token";

const TokenCreator = () => {
  const [tokenData,setTokenData]= useState<Token>();
  return (
    <div className="p-6 pb-0 m-24">
      <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow space-y-6 font-satoshi ">
        <div className="text-center">
          <h4 className="text-2xl font-bold ">Token Creator</h4>
          <p className="font-normal text-sm text-[#787575]">
            Easily Create your own Token in just 7+1 steps without Coding.
          </p>
        </div>

        <form className="space-y-2 font-centra">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <div className="flex gap-1">
                <span className="text-[#FF3333]">*</span>
                <label className="block font-medium text-base"> Name</label>
              </div>
              <Input
                type="text"
                placeholder="Ex: Zoken"
                className="w-full h-12 border rounded-lg px-4 py-2 mt-1 placeholder:text-[#ABA8A1]"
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
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <div className="flex gap-1">
                <span className="text-[#FF3333]">*</span>
                <label className="block font-medium text-base">Decimal</label>
              </div>
              <Input
                type="number"
                placeholder="6"
                className="w-full h-12 border rounded-lg px-4 py-2 mt-1 placeholder:text-[#ABA8A1]"
              />
              <p className="text-xs text-[#787575] mt-1">
                Most token use 6 decimals
              </p>
            </div>
            <div>
              <div className="flex gap-1">
                <span className="text-[#FF3333]">*</span>
                <label className="block font-medium text-base">Supply</label>
              </div>
              <Input
                type="number"
                placeholder="1"
                className="w-full h-12 border rounded px-4 py-2 mt-1 placeholder:text-[#ABA8A1]"
              />
              <p className="text-xs text-[#787575] mt-1">Most token use 10B</p>
            </div>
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
              className="w-full h-12 placeholder:text-[#ABA8A1] border rounded px-4 py-2 mt-1"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex gap-1">
                <span className="text-[#FF3333]">*</span>
                <label className="block font-medium text-base">Image</label>
              </div>
              <>
                <Input
                  type="file"
                  className="absolute opacity-0 -z-1 !bg-transparent rounded-lg h-32 w-full file:hidden cursor-pointer "
                />

                <div className="text-center -mt-24 h-32 pointer-events-none rounded-lg  !border-2 !border-dashed !border-[#EBECEC]">
                  <div className="flex items-center flex-col p-6">
                    <Icon icon={<Upload />} />
                    <p className="text-sm font-medium text-[#787575]">
                      Drag and drop here to upload
                    </p>
                    <p className="text-xs text-[#787575] font-normal">
                      png, .jpg, 1000x1000px
                    </p>
                  </div>
                </div>
              </>
            </div>
            <div>
              <div className="flex flex-row justify-between">
                <div className="flex gap-1">
                  <span className="text-[#FF3333]">*</span>
                  <label className="block font-medium text-base">
                    Description
                  </label>
                </div>
                <p className="text-xs text-gray-500 mt-1 text-right">0/500</p>
              </div>
              <textarea
                maxLength={500}
                placeholder="Ex: First community token on Zoken..."
                className="w-full rounded px-4 py-2 mt-2 h-32 placeholder:text-[#ABA8A1] bg-[#F5FBFB] border border-transparent hover:border-[#009E99] focus:border-[#009E99] outline-none focus:ring-0 focus:border-transparent disabled:cursor-not-allowed"
              />
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-medium text-[#0D0D0D]">
              Add Social Links & Tags
            </h3>
            <p className="font-normal text-sm text-[#ABA8A1]">
              Max 32 characters in your name
            </p>
            <div className="flex flex-col gap-4">
              <div className="flex flex-row justify-center items-center gap-4">
                <label className=" font-medium text-base w-20 ">Website:</label>
                <div className="relative w-full">
                  <span className="absolute w-full right-0 top-3 left-2 mt-1">
                    <Icon
                      icon={<img src={group} className="object-cover" />}
                      size={"wh"}
                    />
                  </span>
                  <Input
                    type="url"
                    placeholder="https://"
                    className="w-full border  rounded pr-4 pl-8 mt-1 flex-1"
                  />
                </div>
              </div>
              <div className="flex flex-row items-center gap-4">
                <label className=" font-medium text-base w-20">Telegram:</label>
                <div className="relative w-full">
                  <span className="absolute w-full right-0 top-3 left-2 mt-1">
                    <Icon
                      icon={
                        <img
                          src={tele}
                          className="object-cover text-[#787575]"
                        />
                      }
                      size={"wh"}
                    />
                  </span>
                  <Input
                    type="url"
                    placeholder="https://t.me/..."
                    className="w-full border rounded pr-4 pl-8 py-2 mt-1 "
                  />
                </div>
              </div>
              <div className="flex flex-row justify-center items-center gap-4">
                <label className=" font-medium text-base w-20">Discord:</label>
                <div className="relative w-full">
                  <span className="absolute w-full right-0 top-3 left-2 mt-1">
                    <Icon
                      icon={<img src={discord} className="object-cover" />}
                      size={"wh"}
                    />
                  </span>
                  <Input
                    type="url"
                    placeholder="https://discord.com/..."
                    className="w-full border rounded pr-4 pl-8 mt-1 flex-1"
                  />
                </div>
              </div>
              <div className="flex flex-row justify-center items-center gap-4">
                <label className=" font-medium text-base w-20">Twitter:</label>
                <div className="relative w-full">
                  <span className="absolute w-full right-0 top-3 left-2 mt-1">
                    <Icon
                      icon={<img src={group} className="object-cover" />}
                      size={"wh"}
                    />
                  </span>
                  <Input
                    type="url"
                    placeholder="https://twitter.com/..."
                    className="w-full border rounded pr-4 pl-8 mt-1 flex-1"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="text-center !mt-4">
            <Button className="bg-[#009E99] w-full text-white font-semibold p-4 rounded-full hover:bg-teal-600 transition">
              Create
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
export default TokenCreator;
