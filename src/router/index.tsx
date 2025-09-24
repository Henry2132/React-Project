import { createBrowserRouter } from "react-router-dom";
import Profile from "../components/profile";
import App from "../App";
import LeftMenu from "../components/left-menu";
import Layout from "../components/layout";
import TokenCreator from "../components/token/tokencreator";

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
      { path: "tokencreator", element: <TokenCreator/>},
    ],
  },
]);
