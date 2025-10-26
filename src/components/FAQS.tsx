import { motion } from "framer-motion";
import { useState } from "react";
import clsx from "clsx";
import { faqData } from "@/constants/constants";

function FAQS() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  // toggle handler
  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  return (
    <>
      <div className="wrapper flex flex-col gap-5 pb-[5%]" id="faqs">
        <div className="flex flex-col items-center">
          <motion.h2
            initial={{ y: -100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mb-3 text-lg"
          >
            Frequently{" "}
            <span className="text-primary font-bold">Asked Questions</span>
          </motion.h2>
          <motion.h3
            initial={{ y: -100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="font-unbounded text-3xl"
          >
            Find answers and get started with Crypgo
          </motion.h3>
          <motion.p
            initial={{ y: -100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="mt-3 text-gray-400"
          >
            Everything you need to know to manage your crypto investments
            confidently
          </motion.p>
        </div>
        {/* FAQ List */}
        <div className="mt-10 flex w-full flex-col gap-4">
          {faqData.map((item, index) => (
            <motion.div
              initial={{ y: -100, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 1.2 }}
              key={index}
              className="cursor-pointer overflow-hidden rounded-md bg-[#171f27] shadow-md"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className={clsx(
                  "hover:text-primary flex w-full cursor-pointer items-center justify-between px-6 py-5 text-left transition-colors",
                  openIndex === index ? "text-primary" : "text-white",
                  "hover:bg-[#212d38]",
                )}
              >
                <span className="font-unbounded text-light text-sm">
                  {item.question}
                </span>
                <span>{openIndex === index ? "-" : "+"}</span>
              </button>
              <div
                className={clsx(
                  "overflow-hidden transition-all duration-500",
                  openIndex === index ? "max-h-96" : "max-h-0 py-0",
                )}
              >
                <div className="border-primary border-t bg-[#171f27] px-6 py-3 text-gray-400">
                  {item.answer}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
}

export default FAQS;
