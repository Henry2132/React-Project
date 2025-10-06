import { SignUp } from "../../interface/singup";
import { SignIn } from "../../interface/signin";
import api from "../../api/api";

export const signUpServices =  async(signup:SignUp) =>{
    const res = await api.post(`/users/sign-up`,signup);
    return res.data;
}

export const signInServices = async(signin:SignIn )=>{
    const res = await api.post('/users/sign-in',signin);
    return res.data;
}