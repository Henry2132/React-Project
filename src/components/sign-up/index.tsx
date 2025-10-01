import { Link } from "react-router-dom";
import { Button } from "../component/Button";
import { Input } from "../component/Input";
import { useState } from "react";
import { SignUp } from "../../interface/singup";

const SignUpPage = () => {
  const [signupData, setSignUpData] = useState<SignUp>({walletAddress:"",password:""});
  return (
    <>
      <h3 className=" font-bold text-center text-black text-xl">Sign in</h3>
      <form className="space-y-2 ">
        <p className="font-medium text-base">Wallet Address</p>
        <Input type="email" placeholder="Ox..." value={signupData.walletAddress} onChange={(e)=>setSignUpData({...signupData,walletAddress: e.target.value})}/>
        <p className="font-medium text-base">Password</p>
        <Input type="password" placeholder="**********" value={signupData.password} onChange={(e)=>setSignUpData({...signupData,password: e.target.value})}/>
        <p className="font-medium text-base">Confirm Password</p>
        <Input type="password" placeholder="**********" />
        <Button
          type="submit"
          className={`w-full text-white py-2 !mt-4 rounded-full bg-[#009E99]`}
        >
          Sign
        </Button>
      </form>
      <Button variant="link" className="ml-20 mt-3 font-normal text-xs">
        You haven't Account ?
      </Button>
    </>
  );
};

export default SignUpPage;
