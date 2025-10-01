import { Link } from "react-router-dom";
import { Button } from "../component/Button";
import { Input } from "../component/Input";
import { useState } from "react";
import { SignUp } from "../../interface/singup";
import { signUpServices } from "../../services/auth/auth.service";
import { useForm } from "react-hook-form";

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
  } = useForm<SignUp>({defaultValues:{
    walletAddress: "",
    password: "",
    confirmPassword: "",
  }});

  const handleSignUp = async (signup :SignUp) => {
    const signupDetail: SignUp = {
      walletAddress: signup.walletAddress,
      password: signup.password,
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
      <h3 className=" font-bold text-center text-black text-xl">Register</h3>
      <form className="space-y-2 " onSubmit={handleSubmit(handleSignUp)}>
        <p className="font-medium text-base">Wallet Address</p>
        <Input
          type="text"
          placeholder="Ox..."
          
          {...register("walletAddress", {
            required: "Please enter wallet address.",
            maxLength: {
              value: 30,
              message: "Maximum 30 characters.",
            },
          })}
          value={signupData.walletAddress}
          onChange={(e) =>
            setSignUpData({ ...signupData, walletAddress: e.target.value })
          }
        />
        <p className="text-red-400">
          {errors.walletAddress?.message}
        </p>
        <p className="font-medium text-base">Password</p>
        <Input
          type="password"
          placeholder="**********"
          {...register("password", {
            required: "Please enter password.",minLength:{
              value : 6,
              message :"At least 6 characters."
            }
          })}
          value={signupData.password}
          onChange={(e) =>
            setSignUpData({ ...signupData, password: e.target.value })
          }
        />
          <span className="text-red-400">
          {errors.password?.message?.toString()}
        </span>
        <p className="font-medium text-base">Confirm Password</p>
        <Input
          type="password"
          placeholder="**********"
          {...register("confirmPassword", {
            required: "Please confirm passworrd.",
          })}
          value={signupData.confirmPassword}
          onChange={(e) =>
            setSignUpData({ ...signupData, confirmPassword: e.target.value })
          }
        />
        <span className="text-red-400">{errors.confirmPassword?.message}</span>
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
