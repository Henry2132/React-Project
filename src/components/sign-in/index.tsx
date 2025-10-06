import { useNavigate } from "react-router-dom";
import { Input } from "../component/Input";
import { Button } from "../component/Button";
import { useState } from "react";
import { SignIn } from "../../interface/signin";
import { useForm } from "react-hook-form";
import { signInServices, signUpServices } from "../../services/auth/auth.service";


const SignInPage = () => {
  const [signInData, setSignInData] = useState<SignIn>({
    walletAddress: "",
    password: "",
  });

  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm({
    defaultValues: {
      walletAddress: "",
      password: "",
    },
  });
  const handleSignIn = async () => {
    const { ...signin } = signInData;
    try {
      const res = await signInServices(signin);
      localStorage.setItem("token", res.data);
      navigate("/profile"), { replace: true };
      console.log("Sign in Successfull !", res);
    } catch (error: any) {
      if (error.response?.data?.message === "Invalid wallet address.") {
        setError("walletAddress", {
          type: "manual",
          message: "Wallet Address incorret",
        });
      } else if (error.response?.data?.message === "Invalid password.") {
        setError("password", {
          type: "manual",
          message: "Password incorret",
        });
      } else {
        console.log("sign in error:", error);
      }
    }
  };

  return (
    <>
      <h3 className=" font-bold text-center text-black text-xl">Sign in</h3>
      <form className="space-y-4 " onSubmit={handleSubmit(handleSignIn)}>
        <p className="font-medium text-base">Wallet Address</p>
        <Input
          type="text"
          placeholder="Ox..."
          className="!mt-1"
          {...register("walletAddress")}
          value={signInData.walletAddress}
          onChange={(e) =>
            setSignInData({ ...signInData, walletAddress: e.target.value })
          }
        />
        <span className="text-red-400 text-xs">
          {errors.walletAddress?.message}
        </span>
        <p className="font-medium text-base">Password</p>
        <Input
          type="password"
          placeholder="**********"
          className="pt-5 !mt-1"
          {...register("password")}
          value={signInData.password}
          onChange={(e) =>
            setSignInData({ ...signInData, password: e.target.value })
          }
        />
        <span className="text-red-400 text-xs">{errors.password?.message}</span>
        <Button
          className="w-full text-center text-white p-2 rounded-full  bg-[#009E99] block"
          disabled={!signInData.walletAddress || !signInData.password}
        >
          Sign
        </Button>
        <Button variant="link" className="ml-20 font-normal text-xs">
          You haven't Account ?
        </Button>
      </form>
    </>
  );
};

export default SignInPage;
