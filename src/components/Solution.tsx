import { motion } from "framer-motion";

import bitcoinImg from "@/assets/img-bitcoin.png";
import solutionIcon1 from "@/assets/solution-icon-1.svg";
import solutionIcon2 from "@/assets/solution-icon-2.svg";
import solutionIcon3 from "@/assets/solution-icon-3.svg";
import solutionIcon4 from "@/assets/solution-icon-4.svg";

function Solution() {
  return (
    <>
      <div className="my-[5%] px-[8%] lg:px-[16%]">
        <div className="flex-center flex-col gap-10 text-center">
          <div className="flex flex-col">
            <motion.h3
              initial={{ y: -100, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="text-xl font-semibold"
            >
              We deliver{" "}
              <span className="text-primary font-bold">best solution</span>
            </motion.h3>
            <motion.h2
              initial={{ y: -100, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="mt-6 text-lg font-bold lg:mt-5 lg:text-3xl"
            >
              One platform with versatile tools to
              <br />
              give you freedom in buying and selling
            </motion.h2>
          </div>
          <div className="relative mt-10 flex flex-col">
            {/* col 1 */}
            <motion.div
              initial={{ y: -100, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="mt-0 flex flex-col items-center justify-between gap-10 md:flex-row lg:mt-[15%] lg:gap-[70%]"
              id="benefits"
            ></motion.div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Solution;
