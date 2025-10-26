import { motion } from "framer-motion";

import featureImg from "@/assets/img-Features.png";
import FeaturesItems from "./FeaturesItems";
import FeaturesSupport from "./FeaturesSupport";

function Features() {
  return (
    <>
      <div className="wrapper" id="features">
        <div className="flex flex-col items-center justify-between gap-5 lg:flex-row">
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="container-col"
          >
            <img
              src={featureImg}
              alt="feature-img"
              className="w-full lg:w-[85%]"
            />
          </motion.div>
          <div className="container-col">
            <motion.h2
              initial={{ y: -100, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mb-3 text-lg"
            >
              Our UiCrypto{" "}
              <span className="text-primary font-bold">Features</span>
            </motion.h2>
            <motion.h3
              initial={{ y: -100, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="font-unbounded text-3xl"
            >
              Empower your crypto business
            </motion.h3>
            <motion.p
              initial={{ y: -100, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="mt-3 text-gray-400"
            >
              Access advanced tools and security features to scale your crypto
              operations seamlessly.
            </motion.p>
            <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
              <FeaturesItems />
            </div>
          </div>
        </div>
        <div className="mt-[5%] flex flex-col gap-5">
          <div className="flex flex-col items-center">
            <motion.h3
              initial={{ y: -100, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="text-lg font-semibold"
            >
              Here for You,{" "}
              <span className="text-primary font-bold"> Always</span>
            </motion.h3>
            <motion.h3
              initial={{ y: -100, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="font-unbounded mt-2 text-2xl leading-[4.5rem] lg:text-3xl"
            >
              Start your crypto journey with Cryogo today!
            </motion.h3>
          </div>
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="banner2 mt-20 grid grid-cols-1 gap-10 rounded-2xl border border-gray-700 bg-[#0c121b] p-25 md:grid-cols-2 lg:grid-cols-3 lg:gap-20"
          >
            <FeaturesSupport />
          </motion.div>
        </div>
      </div>
    </>
  );
}

export default Features;
