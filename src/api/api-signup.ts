import axios from "axios";
import { SignUp } from "../interface/singup";


export const url = "http://localhost:5035/v1";
export const postSignUp = async (signup: SignUp) => {
  return (await axios.post(`${url}/users/sign-up`, signup)).data;
};
