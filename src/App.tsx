import Footer from "./components/footer";
import Header from "./components/header";
import LeftMenu from "./components/left-menu";
import Home from "./pages/home";

const App = () => {
  return (
    <div>
      <Header />
      <main>
        <Home />
      </main>
      <Footer />
      <LeftMenu/>
    </div>
  );
};

export default App;
