import { SignUp } from "../../interface/singup";
import { api } from "../../api/api";
import { SignIn } from "../../interface/signin";

export const signUpServices =  async(signup:SignUp) =>{
    const res = await api.post(`/users/sign-in`,signup);
    return res.data;
}

export const signInServices = async(signin:SignIn )=>{
    const res = await api.post('/users/sign-in',signin);
    return res.data;
}