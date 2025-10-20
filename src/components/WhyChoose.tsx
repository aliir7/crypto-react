import { motion } from "framer-motion";

import chooseIcon1 from "@/assets/chooseus-icon-1.svg";
import chooseIcon2 from "@/assets/chooseus-icon-2.svg";
import chooseIcon3 from "@/assets/chooseus-icon-3.svg";
import workWithUs from "@/assets/work-with-us.png";
import ChooseUs from "./ChooseUs";

function WhyChoose() {
  return (
    <>
      <div
        className="wrapper flex flex-col items-center justify-between gap-10 lg:flex-row"
        id="why-uicrypto"
      >
        <div className="flex w-full flex-col gap-5 lg:w-1/2">
          <motion.h3
            initial={{ y: -100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="text-xl font-semibold"
          >
            Why choose <span className="text-primary font-bold">Uicrypto</span>
          </motion.h3>
          <motion.h2
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="font-unbounded mt-6 text-lg leading-[4rem] font-bold lg:mt-5 lg:text-3xl"
          >
            Unlock powerful features for modern traders
          </motion.h2>
          <div className="mt-2 grid w-full grid-cols-1 gap-5 md:grid-cols-2">
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 1.2 }}
              className="flex items-center gap-3"
            >
              <img
                src={chooseIcon1}
                alt="choose-us-1"
                width={50}
                height={50}
                className="rounded-full bg-[#181b23] p-3"
              />
              <p className="text-xs font-light">
                Secure and fast crypto trading
              </p>
            </motion.div>
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 1.3 }}
              className="flex items-center gap-3"
            >
              <img
                src={chooseIcon2}
                alt="choose-us-2"
                width={50}
                height={50}
                className="rounded-full bg-[#181b23] p-3"
              />
              <p className="text-xs font-light">Seamless wallet integration</p>
            </motion.div>
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 1.4 }}
              className="flex items-center gap-3"
            >
              <img
                src={chooseIcon3}
                alt="choose-us-3"
                width={50}
                height={50}
                className="rounded-full bg-[#181b23] p-3"
              />
              <p className="text-xs font-light">
                Launch and manage blockchain assets
              </p>
            </motion.div>
          </div>
        </div>
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 1.3 }}
          className="w-full lg:w-1/2"
        >
          <img src={workWithUs} alt="work-with-us" />
        </motion.div>
      </div>
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: 1.7 }}
        className="px[8%] grid grid-cols-1 gap-10 pb-10 md:grid-cols-2 lg:grid-cols-4 lg:px-[16%]"
      >
        <ChooseUs title="4M+" description="Active users" />
        <ChooseUs title="24/7" description="Users support" />
        <ChooseUs title="113+" description="Countries" />
        <ChooseUs title="$21B+" description="Trade volume" />
      </motion.div>
    </>
  );
}

export default WhyChoose;
