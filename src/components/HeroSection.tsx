import { motion } from "framer-motion";
import { BsArrowRight } from "react-icons/bs";
import heroImg from "@/assets/Hero1.png";

function HeroSection() {
  return (
    <>
      <div
        id="hero"
        className="hero mt-[20%] flex flex-col items-center justify-between gap-10 px-[8%] lg:mt-[8%] lg:flex-row lg:px-[16%]"
      >
        <div className="hero-content flex w-full flex-col items-start gap-4 lg:w-1/2">
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <span className="text-primary inline rounded-full border border-gray-500 bg-[#ffb05b2f] px-8 py-3 font-bold">
              Unlock the Power of Digital Assets
            </span>
          </motion.div>
          <motion.h1
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="font-unbounded mt-3 text-[2rem] leading-[4rem] capitalize lg:text-[3rem] lg:leading-[5rem]"
          >
            smart and trusted crypto trading platform
          </motion.h1>
          <motion.p
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className=""
          >
            Discover a smarter way to trade cryptocurrencies with our secure and
            efficient platform. Access real-time market data, powerful tools.
            Designed for both beginners and pros, fast, and reliable.
          </motion.p>
          <motion.button
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="bg-primary mt-5 flex cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 pb-3 text-xl transition-all duration-300 hover:bg-white hover:text-black"
          >
            Explore more
            <BsArrowRight />
          </motion.button>
        </div>
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 1.2 }}
          className="hero-image flex w-full flex-col pt-10 lg:w-1/2"
        >
          <img src={heroImg} alt="hero-img" className="w-[90%]" />
        </motion.div>
      </div>
    </>
  );
}

export default HeroSection;
