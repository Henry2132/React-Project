import { createBrowserRouter } from "react-router-dom";
import Profile from "../components/profile";
import App from "../App";


import Layout from "../components/layout";
import TokenCreator from "../components/token/tokencreator";
import Nftcollection from "../components/component/nft/NftCollection";
import NftCollection from "../components/component/nft/NftCollection";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/profile",
    element: <Profile />,
  },
  {
    path: "/profile",
    element: <Layout />,
    children: [
      { index: true, element: <Profile /> },
      { path: "tokencreator", element: <TokenCreator/> },
      { path: "tokenlist", element: <TokenCreator/> },
      { path: "nftcollection", element: <NftCollection/> },
    ],
  },
]);
