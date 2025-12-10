import { motion } from "framer-motion";

export default function Historia(){
  return (
    <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:0.8}}
      className="max-w-4xl mx-auto py-10 leading-relaxed">
      <h2 className="text-4xl font-bold text-red-400 mb-4">História / Lore</h2>
      <p>A Academia Hyakkaou é regida pelo Conselho Estudantil...</p>
    </motion.div>
  );
}
