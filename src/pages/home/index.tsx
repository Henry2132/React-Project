import { Button } from "../../components/ui/button";
import homeImg from "../../images/BG1.png";
const Home = () => {
  return (
    <div className="bg-[#F5F5F5] min-h-screen px-4 py-4">
      <div className="p-8 relative">
        <img src={homeImg} alt="Home-img" className="rounded-md" />
        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center font-normal space-y-4">
          <h1 className="text-2xl">Token & NPT with Ease</h1>
          <p>Launch Token, Liquidity, Airdrops and much more.</p>
          <p>Effortless and without coding.</p>
          <Button
            className="rounded-full bg-white text-[#009E99]"
            variant={"secondary"}
          >
            Connect your wallet
          </Button>
        </div>
      </div>
    </div>
  );
};
export default Home;
