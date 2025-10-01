import axios from "axios";
import { SignUp } from "../../interface/singup";
import { api } from "../../api/api";

export const signUpServices =  async(signup:SignUp) =>{
    return (await axios.post(`${api}/users/sign-up`,signup)).data;
}