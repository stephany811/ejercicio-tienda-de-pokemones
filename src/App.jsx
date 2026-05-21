import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import PokesList from "./pages/PokesList";
import NotFound from "./pages/NotFound";
import NavBar from "./components/NavBar";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { CarritoProvider } from "./components/CarritoContext";



function App() {
  

 return (
  <CarritoProvider>
    <Router>
      <Header />
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/product" element={<PokesList />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </Router>
    </CarritoProvider>
    
  );
}

 
export default App
