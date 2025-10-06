import api from "../../api/api"

export const createToken = async(token:FormData)=>{
    const res = await api.post("/tokens/",token);
    return res.data
}