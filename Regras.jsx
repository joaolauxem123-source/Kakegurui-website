import { motion } from "framer-motion";

export default function Regras(){
  return (
    <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:0.8}}
      className="max-w-4xl mx-auto py-10 leading-relaxed">
      <h2 className="text-4xl font-bold text-red-400 mb-4">Regras e Sistema</h2>
      <p>O sistema utiliza atributos, fichas, PC e Plano de Vida...</p>
    </motion.div>
  );
}
