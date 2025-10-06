import { api } from "../../api/api"

export const getProfile = async()=>{
    const token = localStorage.getItem("token");
    const res = await api.get('/users/profile',{
        headers:{
            Authorization : `Bearer ${token}`
        }
    });
    return res.data;
}