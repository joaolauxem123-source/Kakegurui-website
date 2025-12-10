
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <motion.nav initial={{opacity:0,y:-20}} animate={{opacity:1,y:0}} transition={{duration:0.8}}
      className="fixed w-full top-0 bg-black/40 backdrop-blur-md border-b border-red-700 z-50">
      <div className="max-w-5xl mx-auto flex justify-between items-center p-4 text-xl">
        <span className="font-bold tracking-widest text-red-400">Kakegurui RPG</span>
        <div className="flex gap-6">
          <NavLink to="/">Início</NavLink>
          <NavLink to="/historia">História</NavLink>
          <NavLink to="/regras">Regras</NavLink>
          <NavLink to="/classes">Classes</NavLink>
          <NavLink to="/participar">Participar</NavLink>
        </div>
      </div>
    </motion.nav>
  );
}

function NavLink({to, children}) {
  return <Link className="hover:text-red-400 transition" to={to}>{children}</Link>
}
