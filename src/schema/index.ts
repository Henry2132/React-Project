import * as yup from "yup";
import { SignUp } from "../interface/singup";
import { Profile } from "../interface/profile";
import Token from "../interface/token";
//Minimum 6 characters, at least one letter and one number
const passwordRules = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;
const urlRegex =
  /^(https?:\/\/)?(www\.)?[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}([\/\w .-]*)*\/?$/;

export const basicSchema: yup.ObjectSchema<SignUp> = yup.object().shape({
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
    .oneOf([yup.ref("password")], "Incorrect password")
    .required("Please confirm password"),
});

export const basicSchemaProfile: yup.ObjectSchema<Profile> = yup
  .object()
  .shape({
    username: yup.string().required("Please enter username"),
    bio: yup.string().max(500).required("Bio cannot exceed 500 characters."),
    xUrl: yup
      .string()
      .required("Please enter url")
      .matches(urlRegex, { message: "Invalid X (Twitter) URL." }),
    telegramUrl: yup
      .string()
      .required("Please enter url")
      .matches(urlRegex, { message: "Invalid Telegram URL." }),
    githubUrl: yup
      .string()
      .required("Please enter url")
      .matches(urlRegex, { message: "Invalid GitHub URL." }),
  });

export const basicSchemaToken: yup.ObjectSchema<Token> = yup.object().shape({
  name: yup.string().required("Please enter name").max(32),
  symbol: yup.string().required("Please enter symbol").max(8),
  decimals: yup
    .string()
    .required("Please enter decimals")
    .min(1, { message: "Decimals must be between 1 and 18." })
    .max(18, { message: "Decimals must be between 1 and 18." }),
  supply: yup.string().required("Please enter supply"),
  image: yup.mixed(),
  description: yup
    .string()
    .required("Please enter description")
    .max(500, { message: "Description cannot exceed 500 characters." }),
  websiteUrl: yup
    .string()
    .required("Please enter url")
    .matches(urlRegex, { message: "Invalid Website URL." }),

  telegramUrl: yup
    .string()
    .required("Please enter url")
    .matches(urlRegex, { message: "Invalid Telegram URL." }),
  discordUrl: yup
    .string()
    .required("Please enter url")
    .matches(urlRegex, { message: "Invalid Discord URL." }),
  xUrl: yup
    .string()
    .required("Please enter url")
    .matches(urlRegex, { message: "Invalid X (Twitter) URL." }),
});
