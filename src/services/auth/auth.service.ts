import axios from "axios";
import { SignUp } from "../../interface/singup";
import { api } from "../../api/api";

export const signUpServices =  async(signup:SignUp) =>{
    const res = await axios.post(`${api}/users/sign-up`,signup);
    return res.data;
}