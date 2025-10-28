import api from "../../api/api"

export const createToken = async(token:FormData)=>{
    const res = await api.post("/tokens/",token);
    return res.data
}

export const getTokenList = async(page: number)=>{
    const res = await api.get(`/tokens?page=${page}`);
    return res.data
}