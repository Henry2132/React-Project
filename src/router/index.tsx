import { createBrowserRouter, Navigate } from "react-router-dom";
import Profile from "../components/profile";
import App from "../App";

import Layout from "../components/layout";
import TokenCreator from "../components/token/tokencreator";

import NftCollection from "../components/component/nft/NftCollection";
import NftList from "../components/component/nft/NftList";
import TokenList from "../components/token/tokenlist";
import ProtectRoutesSignIn from "./ProtectRoutesSignIn";
import ProtectRoutesLogout from "./ProtectRoutesLogout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to={"/home"} />,
  },
  {
    path: "/home",
    element: (
      <ProtectRoutesSignIn>
        <App />
      </ProtectRoutesSignIn>
    ),
  },
  {
    path: "/profile",
    element: <Profile />,
  },
  {
    path: "/profile",
    element: (
      <ProtectRoutesLogout>
        <Layout />
      </ProtectRoutesLogout>
    ),
    children: [
      { index: true, element: <Profile /> },
      { path: "tokencreator", element: <TokenCreator /> },
      { path: "tokenlist", element: <TokenList /> },
      { path: "nftcollection", element: <NftCollection /> },
      { path: "nftlist", element: <NftList /> },
    ],
  },
]);
