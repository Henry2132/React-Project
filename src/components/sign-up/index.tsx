import { Button } from "../component/Button";
import { Input } from "../component/Input";
import { useState } from "react";
import { SignUp } from "../../interface/singup";
import { signUpServices } from "../../services/auth/auth.service";
import { useForm } from "react-hook-form";
import { basicSchema } from "../../schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "react-toastify";

const SignUpPage = () => {
  const [signupData, setSignUpData] = useState<SignUp>({
    walletAddress: "",
    password: "",
    confirmPassword: "",
  });
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setError,
  } = useForm<SignUp>({
    defaultValues: {
      walletAddress: "",
      password: "",
      confirmPassword: "",
    },
    resolver: yupResolver(basicSchema),
  });

  const handleSignUp = async (signup: SignUp) => {
    const signupDetail: SignUp = {
      walletAddress: signup.walletAddress,
      password: signup.password,
    };
    try {
      const res = await signUpServices(signupDetail);
      await new Promise((relsove) => setTimeout(relsove, 1000));
      toast.success("Registration successful!");
      reset();
      console.log("Sign-up successfull", res);
    } catch (error: any) {
      if (
        error.response?.data?.message === "Wallet address already registered."
      ) {
        setError("walletAddress", {
          type: "manual",
          message: "Account already exitss",
        });
      } else {
        console.log("Sing up error :", error);
      }
    }
  };
  return (
    <>
      <h3 className=" font-bold text-center text-black text-xl">Register</h3>
      <form className="space-y-2 " onSubmit={handleSubmit(handleSignUp)}>
        <p className="font-medium text-base">Wallet Address</p>
        <Input
          type="text"
          placeholder="Ox..."
          {...register("walletAddress")}
          value={signupData.walletAddress}
          onChange={(e) =>
            setSignUpData({ ...signupData, walletAddress: e.target.value })
          }
        />
        <span className="text-red-400 text-xs">
          {errors.walletAddress?.message}
        </span>
        <p className="font-medium text-base">Password</p>
        <Input
          type="password"
          placeholder="**********"
          {...register("password")}
          value={signupData.password}
          onChange={(e) =>
            setSignUpData({ ...signupData, password: e.target.value })
          }
        />
        <span className="text-red-400 text-xs">
          {errors.password?.message?.toString()}
        </span>
        <p className="font-medium text-base">Confirm Password</p>
        <Input
          type="password"
          placeholder="**********"
          {...register("confirmPassword")}
          value={signupData.confirmPassword}
          onChange={(e) =>
            setSignUpData({ ...signupData, confirmPassword: e.target.value })
          }
        />
        <span className="text-red-400 text-xs">
          {errors.confirmPassword?.message}
        </span>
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
