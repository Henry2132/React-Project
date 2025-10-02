import * as yup from "yup";
import { SignUp } from "../interface/singup";
//Minimum 6 characters, at least one letter and one number
const passwordRules = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;

export const basicSchema : yup.ObjectSchema<SignUp> = yup.object().shape({
  walletAddress: yup
    .string()
    .required("Please enter wallte address")
    .max(30, { message: "Maximum 30 charactes" }),
  password: yup
    .string()
    .min(6)
    .matches(passwordRules, { message: "Please create a stronger password" })
    .required("Please enter password"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")],"Incorrect password")
    .required("Please confirm password"),
});
