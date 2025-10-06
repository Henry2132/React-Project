import frame from "../../images/Frame.png";
import { Icon } from "../ui/icon";
import vector from "../../images/Vector.png";
import tele from "../../images/Tele.png";
import git from "../../images/git.png";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { useEffect, useState } from "react";
import { Profile } from "../../interface/profile";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { basicSchemaProfile } from "../../schema";
import { getProfile, putProfile } from "../../services/profile/profile.service";

const Account = () => {
  const [showEdit, setEdit] = useState(false);
  const [walletAddress, setWalletAddress] = useState("");
  const [profileData, setProfileData] = useState<Profile>({
    username: "",
    bio: "",
    xUrl: "",
    telegramUrl: "",
    githubUrl: "",
  });
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<Profile>({
    defaultValues: {
      username: "",
      bio: "",
      xUrl: "",
      telegramUrl: "",
      githubUrl: "",
    },
    resolver: yupResolver(basicSchemaProfile),
  });
  useEffect(() => {
    const displayProfile = async () => {
      try {
        const res = await getProfile();
        setWalletAddress(res.data.walletAddress);
        setProfileData(res.data);
        console.log("Get profile success:", res);
      } catch (error) {
        console.log("error get:", error);
      }
    };
    displayProfile();
  }, []);

  const updateProfile = async () => {
    const { ...profile } = profileData;
    try {
      const res = await putProfile(profile);
      console.log("update sucess", res);
    } catch (error) {
      console.log("error put", error);
    }
  };
  return (
    <>
      <div className="bg-white rounded-lg  w-80 p-6">
        <div className="flex gap-3">
          <img src={frame} />
          <div>
            <p className=" text-base text-black">{walletAddress}</p>
            <span className="text-[#787575] font-semibold text-sm">
              {profileData.username}
            </span>
          </div>
        </div>
        <div className="mt-4">
          <div className="font-semibold">
            <p className="text-lg">Balance</p>
            <p className="text-[#787575] text-sm">200 ZKN</p>
          </div>
          <div className="mt-4 font-semibold">
            <p className="text-lg">Biography</p>
            <p className="text-[#787575] text-sm">{profileData.bio}</p>
          </div>
          <div className="mt-4 font-semibold">
            <p className="text-lg mb-2">Social Links</p>
            <ul className="flex gap-3">
              <li>
                <Icon
                  icon={<img src={vector} className="object-cover" />}
                  size={"sm"}
                />
              </li>
              <li>
                <Icon
                  icon={<img src={tele} className="object-cover" />}
                  size={"wh"}
                />
              </li>
              <li>
                <Icon
                  icon={<img src={git} className="object-cover" />}
                  size={"wh"}
                />
              </li>
            </ul>
          </div>
        </div>
        <Button
          className="w-full rounded-full px-10 cursor-pointer text-xs focus:0 mt-3 bg-[#009E99]"
          onClick={() => setEdit(true)}
        >
          Edit
        </Button>
      </div>

      {showEdit && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg">
            <div className=" shadow-lg rounded-lg p-4 w-96 relative">
              <Button
                variant={"ghost"}
                className="absolute top-2 right-2"
                onClick={() => setEdit(false)}
              >
                ✕
              </Button>
              <>
                <form
                  className="font-centra"
                  onSubmit={handleSubmit(updateProfile)}
                >
                  <h3 className=" font-bold text-center text-black text-xl">
                    Edit Profile
                  </h3>
                  <div className="p-4 flex flex-col">
                    <p className="font-medium text-base">Name</p>
                    <Input
                      type="text"
                      placeholder="John"
                      {...register("username")}
                      value={profileData.username}
                      onChange={(e) =>
                        setProfileData({
                          ...profileData,
                          username: e.target.value,
                        })
                      }
                    />
                    <span className="text-red-400 text-xs">
                      {errors.username?.message}
                    </span>
                    <p className="font-medium text-base mt-1">Biography</p>
                    <textarea
                      placeholder="Write your biography here!"
                      className="h-36 placeholder-[#ABA8A1] flex w-full rounded-md bg-[#F5FBFB] font-normal px-3 py-2 text-base placeholder:text-muted-foreground border border-transparent hover:border-[#009E99] outline-none focus:ring-0 focus:border-transparent disabled:cursor-not-allowed"
                      {...register("bio")}
                      value={profileData.bio}
                      onChange={(e) =>
                        setProfileData({
                          ...profileData,
                          bio: e.target.value,
                        })
                      }
                    />
                    <span className="text-red-400 text-xs inline-block">
                      {errors.bio?.message}
                    </span>
                    <Button
                      type="submit"
                      className="text-white py-2 rounded-lg bg-[#009E99] mt-2 w-16"
                    >
                      Save
                    </Button>
                  </div>
                </form>
                <form
                  className="font-centra"
                  onSubmit={handleSubmit(updateProfile)}
                >
                  <div className=" px-4">
                    <p className="font-medium text-base">Social Links</p>
                    <ul className="relative w-full space-y-2">
                      <li>
                        <span className="absolute left-3 top-5 transform -translate-y-1/2 text-gray-400 text-xl">
                          <Icon
                            icon={<img src={vector} className="object-cover" />}
                            size={"sm"}
                          />
                        </span>

                        <Input
                          type="text"
                          placeholder="Not connected"
                          className=" pl-10 pb-2 hover:border-[#009E99] placeholder:text-[#ABA8A1] placeholder:text-sm"
                          {...register("xUrl")}
                          value={profileData.xUrl}
                          onChange={(e) =>
                            setProfileData({
                              ...profileData,
                              xUrl: e.target.value,
                            })
                          }
                        />
                        <span className="text-red-400 text-xs">
                          {errors.xUrl?.message}
                        </span>
                      </li>
                      <li>
                        <div className="relative ">
                          <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl">
                            <Icon
                              icon={<img src={tele} className="object-cover w-3/4" />}
                              size={"sm"}
                            />
                          </span>

                          <Input
                            type="text"
                            placeholder="Not connected"
                            className=" pl-10 pb-2 hover:border-[#009E99] placeholder:text-[#ABA8A1] placeholder:text-sm "
                            {...register("telegramUrl")}
                            value={profileData.telegramUrl}
                            onChange={(e) =>
                              setProfileData({
                                ...profileData,
                                telegramUrl: e.target.value,
                              })
                            }
                          />
                        </div>
                        <span className="text-red-400 text-xs">
                          {errors.telegramUrl?.message}
                        </span>
                      </li>
                      <li>
                        <div className="relative">
                        <span className="absolute left-3 top-4 transform -translate-y-1/2 text-gray-400 text-xl">
                          <Icon
                            icon={<img src={git} className="object-cover " />}
                            size={"sm"}
                          />
                        </span>

                        <Input
                          type="text"
                          placeholder="Not connected"
                          className=" pl-10 pb-2 hover:border-[#009E99] placeholder:text-[#ABA8A1] placeholder:text-sm "
                          {...register("githubUrl")}
                          value={profileData.githubUrl}
                          onChange={(e) =>
                            setProfileData({
                              ...profileData,
                              githubUrl: e.target.value,
                            })
                          }
                        />
                        </div>
                        <span className="text-red-400 text-xs">
                          {errors.githubUrl?.message}
                        </span>
                      </li>
                    </ul>
                  </div>
                  <Button
                    type="submit"
                    className="w-full  text-[#00706E99] bg-[#D2E5E7] py-2 rounded-full mt-1 "
                  >
                    Save
                  </Button>
                </form>
              </>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Account;
