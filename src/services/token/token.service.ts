import { api } from "../../api/api";
import Token from "../../interface/token";

 const createToken = async(token:Token) =>{
    const res = await api.post("/tokens",token);
    return res.data
}
export default createToken;