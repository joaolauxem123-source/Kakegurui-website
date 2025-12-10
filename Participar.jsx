import { motion } from "framer-motion";

export default function Participar(){
  return (
    <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:0.8}}
      className="max-w-3xl mx-auto py-10 text-center leading-relaxed">
      <h2 className="text-4xl font-bold text-red-400 mb-4">Participe</h2>
      <p className="mb-6">Leia as regras, escolha seu arquétipo e clique abaixo.</p>
      <a href="https://wa.me/5569999170738?text=Quero%20participar%20do%20Kakegurui%20RPG!"
         target="_blank"
         className="bg-red-600 hover:bg-red-800 transition px-6 py-3 rounded-xl text-xl font-bold">
         Entrar pelo WhatsApp
      </a>
    </motion.div>
  );
}
