import { SignUp } from "../../interface/singup";
import { api } from "../../api/api";

export const signUpServices =  async(signup:SignUp) =>{
    const res = await api.post(`/users/sign-up`,signup);
    return res.data;
}