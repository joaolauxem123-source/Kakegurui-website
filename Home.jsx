
import { motion } from "framer-motion";

export default function Home(){
  return (
    <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:0.8}}
      className="max-w-4xl mx-auto py-10 text-center">
      <h1 className="text-5xl font-bold mb-4 text-red-400">Kakegurui RPG: Apostas na Loucura</h1>
      <h2 className="text-2xl mb-4">A Academia Hyakkaou espera por você.</h2>
      <p className="text-xl italic mb-6">"Nesta academia, sua vida não vale nada. Sua liberdade social vale tudo."</p>
      <p>Bem-vindo à Academia Privada Hyakkaou, uma instituição onde jogos de risco definem seu valor...</p>
    </motion.div>
  );
}
