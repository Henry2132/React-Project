import { useState } from "react";
import { Button } from "../../components/ui/button";
import homeImg from "../../images/BG1.png";
import { Input } from "../../components/ui/input";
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
            <Button
              className="rounded-full bg-white text-[#009E99]"
              variant={"secondary"}
              onClick={() => setRegister(true)}
            >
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
              variant={"ghost"}
              className="absolute top-2 right-2"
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
              <p className="font-medium text-base">Confirm Password</p>
              <Input type="password" placeholder="**********" />
              <Button
                type="submit" disabled
                className={`w-full  text-white py-2 rounded-full bg-[#009E99]`}
              >
                Sign
              </Button>
              <Button variant={"link"} className="ml-24 font-normal text-xs">
                You haven't Account ?
              </Button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
export default Home;
