
import { motion } from "framer-motion";

export default function FloatingCards(){
  const cards=["♠","♥","♦","♣","♠","♥","♦","♣"];
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-20">
      {cards.map((c,i)=>(
        <motion.div key={i} className="absolute text-6xl"
          initial={{y:"100vh", x:Math.random()*100+"vw"}} animate={{y:-200, rotate:360}}
          transition={{duration:10+Math.random()*10, repeat:Infinity, ease:"linear"}}>
          {c}
        </motion.div>
      ))}
    </div>
  )
}
