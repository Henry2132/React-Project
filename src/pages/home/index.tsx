import { useState } from "react";

import homeImg from "../../images/BG1.png";

import { Button } from "../../components/component/Button";

import SignUpPage from "../../components/sign-up";
import { ToastContainer } from "react-toastify"
const Home = () => {
  const [showRegister, setRegister] = useState(false);
  return (
    <>
      <div className="bg-[#F5F5F5]">
        <div className="p-8 relative">
          <img src={homeImg} alt="Home-img" className="rounded-md" />
          <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center font-normal space-y-4">
            <h1 className="text-2xl">Token & NPT with Ease</h1>
            <p>Launch Token, Liquidity, Airdrops and much more.</p>
            <p>Effortless and without coding.</p>
            <Button variant="secondary" onClick={() => setRegister(true)}>
              Connect your wallet
            </Button>
          </div>
        </div>
      </div>
      {showRegister && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 font-centra">
          <div className="bg-white rounded-lg shadow-lg p-4 w-96 relative">
            <Button
              onClick={() => setRegister(false)}
              className="absolute top-2 -right-6 pt-2 pb-0 pl-6"
            >
              ✕
            </Button>
               <ToastContainer/>
            <SignUpPage />
          </div>
        </div>
      )}
    </>
  );
};
export default Home;
