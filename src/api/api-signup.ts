import axios from "axios";


export const url = "http://localhost:5035/v1";
export const postSignUp = async (signup: any) => {
  return (await axios.post(`${url}/users/sign-up`, signup)).data;
};
