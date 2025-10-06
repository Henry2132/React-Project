import api from "../../api/api";

export const getProfile = async () => {
  const res = await api.get("/users/profile");
  return res.data;
};
