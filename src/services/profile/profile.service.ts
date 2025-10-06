import api from "../../api/api";
import { Profile } from "../../interface/profile";

export const getProfile = async () => {
  const res = await api.get("/users/profile");
  return res.data;
};

export const putProfile = async (profile:Profile)=>{
  const res = await api.put("/users/profile",profile);
  return res.data;
}