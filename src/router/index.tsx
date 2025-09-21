import { createBrowserRouter } from "react-router-dom";
import Profile from "../components/profile";
import App from "../App";

export const router = createBrowserRouter([
  {
    path: '/',
    element :<App/>
  },{
  path:'/profile',
  element:<Profile/>
}])