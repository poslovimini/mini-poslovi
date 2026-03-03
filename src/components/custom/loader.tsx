import { motion, type Transition } from "motion/react";

export const ThreeDotLoader = () => {
  const transition = (x: number): Transition => {
    return {
      duration: 1,
      repeat: Infinity,
      repeatType: "loop" as const,
      delay: x * 0.2,
      ease: "easeInOut",
    };
  };
  return (
    <div className="flex items-center gap-2">
      <motion.div
        initial={{
          y: 0,
        }}
        animate={{
          y: [0, 10, 0],
        }}
        transition={transition(0)}
        className="size-5 rounded-full bg-gradient-to-b from-primary to-secondary"
      />
      <motion.div
        initial={{
          y: 0,
        }}
        animate={{
          y: [0, 10, 0],
        }}
        transition={transition(1)}
        className="size-5 rounded-full bg-gradient-to-b from-primary to-secondary"
      />
      <motion.div
        initial={{
          y: 0,
        }}
        animate={{
          y: [0, 10, 0],
        }}
        transition={transition(2)}
        className="size-5 rounded-full bg-gradient-to-b from-primary to-secondary"
      />
    </div>
  );
};
