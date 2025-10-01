import { Link } from "react-router-dom";
import { Button } from "../component/Button";
import { Input } from "../component/Input";
import { useState } from "react";
import { SignUp } from "../../interface/singup";
import { signUpServices } from "../../services/auth/auth.service";

const SignUpPage = () => {
  const [signupData, setSignUpData] = useState<SignUp>({
    walletAddress: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const signupDetail: SignUp = {
      walletAddress: signupData.walletAddress,
      password: signupData.password,
    };
    try {
      const res = await signUpServices(signupDetail);
      console.log("Sign-up successfull", res);
    } catch (error) {
      console.log("Sing up error :", error);
    }
  };
  return (
    <>
      <h3 className=" font-bold text-center text-black text-xl">Sign in</h3>
      <form className="space-y-2 " onSubmit={handleSubmit}>
        <p className="font-medium text-base">Wallet Address</p>
        <Input
          type="email"
          placeholder="Ox..."
          value={signupData.walletAddress}
          onChange={(e) =>
            setSignUpData({ ...signupData, walletAddress: e.target.value })
          }
        />
        <p className="font-medium text-base">Password</p>
        <Input
          type="password"
          placeholder="**********"
          value={signupData.password}
          onChange={(e) =>
            setSignUpData({ ...signupData, password: e.target.value })
          }
        />
        <p className="font-medium text-base">Confirm Password</p>
        <Input
          type="password"
          placeholder="**********"
          value={signupData.confirmPassword}
          onChange={(e) =>
            setSignUpData({ ...signupData, confirmPassword: e.target.value })
          }
        />
        <span
          className={`text-sm text-red-600 ${
            signupData.confirmPassword !== signupData.password
              ? "block"
              : "invisible"
          }`}
        >
          Wrong Password
        </span>
        <Button
          type="submit"
          disabled={
            !signupData.walletAddress ||
            !signupData.password ||
            signupData.password !== signupData.confirmPassword
          }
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
