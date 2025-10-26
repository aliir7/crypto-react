import { motion } from "framer-motion";
import CtaButton from "./ui/CtaButton";

function Banner() {
  return (
    <>
      <div className="mt-[5%] px-[8%] py-[5%] lg:px-[16%]">
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="banner flex flex-col items-start justify-between rounded-2xl border border-gray-800 bg-[#c101a] p-16 lg:flex-row lg:items-center"
        >
          <div className="flex flex-col gap-3">
            <h3 className="font-unbounded text-2xl">
              Crypto powered by framer platform
            </h3>
            <p className="text-lg text-gray-400 lg:text-xl">
              Our landing page empower framer developers to have free, safer and
              more trustworthy experiences
            </p>
          </div>
          <CtaButton text="Get Now" />
        </motion.div>
      </div>
    </>
  );
}

export default Banner;
