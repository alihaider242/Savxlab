import { motion } from "framer-motion";

const motionElements = {
  a: motion.a,
  div: motion.div,
  h2: motion.h2,
  h3: motion.h3,
  img: motion.img,
  p: motion.p,
  span: motion.span,
};

export default function ScrollReveal({
  as = "div",
  direction = "left",
  delay = 0,
  children,
  ...props
}) {
  const MotionElement = motionElements[as];

  return (
    <MotionElement
      initial={{ opacity: 0, x: direction === "left" ? -28 : 28 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
        delay,
      }}
      {...props}
    >
      {children}
    </MotionElement>
  );
}
