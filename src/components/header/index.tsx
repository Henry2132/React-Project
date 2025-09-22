import { useState } from "react";

import { Button } from "../component/Button";
import { Input } from "../component/Input";

const Header = () => {
  const [showLogin, setLogin] = useState(false);
  const [isDisabled, setIsDisabled] = useState(false);
  const handleSubmit = () => {
    setIsDisabled(true);
  };
  return (
    <>
      <div className="bg-white p-5  flex justify-between">
        <a className="text-[#00706E] cursor-pointer mt-1">AVW3</a>
        {/* <Button
          className="bg-[#009E99] rounded-full px-10 cursor-pointer text-xs focus:0"
          onClick={() => setLogin(true)}
        >
          Connect
        </Button> */}
        <Button variant="connect" onClick={() => setLogin(true)}>
          Sign
        </Button>
      </div>
      {showLogin && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 font-centra">
          <div className="bg-white rounded-lg shadow-lg p-4 w-96 relative">
            <Button
              onClick={() => setLogin(false)}
              className="absolute top-2 right-2 px-8 pb-0"
            >
              ✕
            </Button>
            <h3 className=" font-bold text-center text-black text-xl">
              Sign in
            </h3>
            <form className="space-y-4 ">
              <p className="font-medium text-base">Wallet Address</p>
              <Input type="email" placeholder="Ox..." />
              <p className="font-medium text-base">Password</p>
              <Input type="password" placeholder="**********" />
              <Button
                type="submit"
                disabled={isDisabled}
                onClick={handleSubmit}
                className={`w-full  text-white py-2 rounded-full ${
                  isDisabled ? "bg-[#07c9c3]" : "bg-[#07c9c3]"
                }`}
              >
                Sign
              </Button>
              <Button variant="link" className="ml-20 font-normal text-xs">
                You haven't Account ?
              </Button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
