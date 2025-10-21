import { BsArrowRight } from "react-icons/bs";
import { motion } from "framer-motion";

type CtaButtonProps = {
  text: string;
};

function CtaButton({ text }: CtaButtonProps) {
  return (
    <motion.button
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: 1 }}
      className="bg-primary mt-5 flex cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 pb-3 text-xl transition-all duration-300 hover:bg-white hover:text-black"
    >
      {text}
      <BsArrowRight />
    </motion.button>
  );
}

export default CtaButton;
