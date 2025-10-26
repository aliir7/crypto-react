import { motion } from "framer-motion";

import bitcoinImg from "@/assets/img-bitcoin.png";
import solutionIcon1 from "@/assets/solution-icon-1.svg";
import solutionIcon2 from "@/assets/solution-icon-2.svg";
import solutionIcon3 from "@/assets/solution-icon-3.svg";
import solutionIcon4 from "@/assets/solution-icon-4.svg";

function Solution() {
  return (
    <>
      <div className="my-[5%] px-[8%] pb-[120px] lg:px-[16%]">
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

          {/* ✅ bitcoin image حالا محدود به همین بخشه */}
          <div className="relative mt-10 flex flex-col">
            {/* col 1 */}
            <motion.div
              initial={{ y: -100, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="mt-0 flex flex-col items-center justify-between gap-10 md:flex-row lg:mt-[15%] lg:gap-[70%]"
              id="benefits"
            >
              <div className="-ms-10 w-full lg:-ms-[10%] lg:w-1/2">
                <div className="flex flex-row-reverse gap-5 lg:items-center">
                  <div className="flex flex-col items-start lg:items-end">
                    <h2 className="font-unbounded mb-3 text-2xl font-thin">
                      Strategy
                    </h2>
                    <p className="text-end">
                      Define your crypto investment goals
                    </p>
                  </div>
                  <img
                    src={solutionIcon1}
                    alt="strategy"
                    width={80}
                    height={80}
                    className="rounded-full bg-[#24272d] p-6"
                  />
                </div>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="flex items-center gap-5">
                  <img
                    src={solutionIcon2}
                    alt="analysis"
                    width={80}
                    height={80}
                    className="rounded-full bg-[#24272d] p-6"
                  />
                  <div className="flex flex-col items-end">
                    <h2 className="font-unbounded mb-3 text-2xl font-thin">
                      Analysis
                    </h2>
                    <p className="text-end">Evaluate market trends crypto</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* col 2 */}
            <motion.div
              initial={{ y: -100, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="mt-0 flex flex-col items-center justify-between gap-10 md:flex-row lg:mt-[15%] lg:gap-[70%]"
            >
              <div className="-ms-10 w-full lg:-ms-[10%] lg:w-1/2">
                <div className="flex flex-row-reverse gap-5 lg:items-center">
                  <div className="flex flex-col items-start lg:items-end">
                    <h2 className="font-unbounded mb-3 text-2xl font-thin">
                      Execution
                    </h2>
                    <p className="text-end">
                      Launch trades and manage investments
                    </p>
                  </div>
                  <img
                    src={solutionIcon3}
                    alt="execution"
                    width={80}
                    height={80}
                    className="rounded-full bg-[#24272d] p-6"
                  />
                </div>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="flex items-center gap-5">
                  <img
                    src={solutionIcon4}
                    alt="monitoring"
                    width={80}
                    height={80}
                    className="rounded-full bg-[#24272d] p-6"
                  />
                  <div className="flex flex-col items-end">
                    <h2 className="font-unbounded mb-3 text-2xl font-thin">
                      Monitoring
                    </h2>
                    <p className="text-end">
                      Track performance and ensure support
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* ✅ تصویر بیت‌کوین حالا فقط در محدوده‌ی Solution */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="absolute inset-0 -z-1 hidden items-center justify-center lg:flex"
            >
              <img src={bitcoinImg} alt="bitcoin" />
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Solution;
