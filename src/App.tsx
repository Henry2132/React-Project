import { Home } from "lucide-react";
import Header from "./components/header";
import Profile from "./components/profile";
import Footer from "./components/footer";
import LeftMenu from "./components/left-menu";

const App = () => {
  return (
    <div>
      <Header />
      <main>
        <Home />
      </main>
      <Footer />
    
    </div>
  );
  return <Profile />;
};

export default App;
