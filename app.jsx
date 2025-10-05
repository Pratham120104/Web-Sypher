import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./components/About";
import Services from "./components/Services";
import Contacts from "./components/Contacts";

export default function App() {
  return (
    <Router>
      <Navbar />
      <div className="pt-20"> {/* padding so content doesn't hide behind navbar */} 
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contacts />} />
        </Routes>
      </div>
    </Router>
  );
}
