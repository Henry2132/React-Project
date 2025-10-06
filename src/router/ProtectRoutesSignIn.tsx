import { ReactNode } from "react";
import { Navigate } from "react-router-dom";

const ProtectRoutesSignIn = ({ children }: { children: ReactNode }) => {
  const token = localStorage.getItem("token");
  return token ? <Navigate to={"/profile"} replace /> : <>{children}</>;
};

export default ProtectRoutesSignIn;
