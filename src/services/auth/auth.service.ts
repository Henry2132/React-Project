import { SignUp } from "../../interface/singup";
import { api } from "../../api/api";

export const signUpServices =  async(signup:SignUp) =>{
    const res = await api.post(`/users/sign-in`,signup);
    return res.data;
}