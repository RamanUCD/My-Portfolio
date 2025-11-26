import React from "react";
import { motion } from "framer-motion";
import Tooltip from "../ui/tooltip/Tooltip";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3, // delay between each child animation
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const CV = () => {
  return (
    <motion.div
      className="flex flex-col items-center justify-center gap-5 md:gap-6"
      id="cv"
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      <Tooltip content="Download">
        <motion.a
          href="/CV/my-resume.pdf" download
          className="glow-on-hover relative px-6 py-3 text-white bg-[#111] rounded-lg z-10 inline-block text-center"
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Download Resume
        </motion.a>
      </Tooltip>
    </motion.div>
  );
};

export default CV;
