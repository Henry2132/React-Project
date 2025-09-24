import { createBrowserRouter } from "react-router-dom";
import Profile from "../components/profile";
import App from "../App";
import LeftMenu from "../components/left-menu";
import TokenCreator from "../components/component/token/tokencreator";
import Layout from "../components/layout";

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
    ],
  },
]);
