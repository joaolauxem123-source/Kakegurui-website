import { motion } from "framer-motion";

export default function Classes(){
  return (
    <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:0.8}}
      className="max-w-4xl mx-auto py-10 leading-relaxed">
      <h2 className="text-4xl font-bold text-red-400 mb-4">Classes / Arquétipos</h2>
      <p>1. O Louco do Risco ...</p>
      <p>2. O Observador Frio ...</p>
      <p>3. O Mago do Baralho ...</p>
      <p>4. A Dama de Gelo ...</p>
    </motion.div>
  );
}
