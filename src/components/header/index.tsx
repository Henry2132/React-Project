import { useState } from "react";

import { Button } from "../component/Button";
import SignInPage from "../sign-in";

const Header = () => {
  const [showLogin, setLogin] = useState(false);

  return (
    <>
      <div className="bg-white p-5  flex justify-between">
        <a className="text-[#00706E] cursor-pointer mt-1">AVW3</a>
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
            <SignInPage />
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
