import Footer from "./components/footer";
import Header from "./components/header";
import Home from "./pages/home";

const App = () => {
  return (
    <div>
      <Header />
      <main className="pt-16 pb-16">
        <Home />
      </main>
      <Footer />
    </div>
  );
};

export default App;
