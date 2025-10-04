import { ReactNode } from "react";
import { Navigate } from "react-router-dom";

const ProtectRoutesLogout = ({ children }: { children: ReactNode }) => {
  const token = localStorage.getItem("token");
  return token ? <>{children}</> : <Navigate to={"/home"} replace />;
};

export default ProtectRoutesLogout;
