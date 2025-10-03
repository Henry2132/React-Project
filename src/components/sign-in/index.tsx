import { Link } from "react-router-dom";
import { Input } from "../component/Input";
import { Button } from "../component/Button";
import { useState } from "react";
import { SignIn } from "../../interface/signin";

const SignInPage = () => {
    const [signInData,setSignInData] = useState<SignIn>({
        walletAddress:"",
        password:""
    })
  return (
    <>
      <h3 className=" font-bold text-center text-black text-xl">Sign in</h3>
      <form className="space-y-4 ">
        <p className="font-medium text-base">Wallet Address</p>
        <Input type="text" placeholder="Ox..." className="!mt-1"  />
        <p className="font-medium text-base">Password</p>
        <Input type="password" placeholder="**********" className="pt-5 !mt-1" />
        <Link
          to={"/profile"}
          className="w-full text-center text-white p-2 rounded-full  bg-[#009E99] block"
        >
          Sign
        </Link>
        <Button variant="link" className="ml-20 font-normal text-xs">
          You haven't Account ?
        </Button>
      </form>
    </>
  );
};

export default SignInPage;
