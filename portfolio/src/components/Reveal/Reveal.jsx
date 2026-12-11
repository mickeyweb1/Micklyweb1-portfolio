
import { motion, useReducedMotion } from "framer-motion";

const motionElements = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  header: motion.header,
};

export default function Reveal({
  as = "div",
  children,
  className = "",
  delay = 0,
  amount = 0.15,
}) {
  const shouldReduceMotion = useReducedMotion();
  const MotionElement = motionElements[as] || motion.div;

  return (
    <MotionElement
      className={className}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={
        shouldReduceMotion ? undefined : { opacity: 1, y: 0 }
      }
      viewport={{
        once: true,
        amount,
      }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </MotionElement>
  );
}
