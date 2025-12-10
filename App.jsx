
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./pages/Home";
import Historia from "./pages/Historia";
import Regras from "./pages/Regras";
import Classes from "./pages/Classes";
import Participar from "./pages/Participar";
import FloatingCards from "./FloatingCards";
import "./styles.css";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-b from-black via-red-900 to-black text-white font-rpg relative overflow-hidden">
        <FloatingCards />
        <Navbar />
        <main className="pt-24 px-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/historia" element={<Historia />} />
            <Route path="/regras" element={<Regras />} />
            <Route path="/classes" element={<Classes />} />
            <Route path="/participar" element={<Participar />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
