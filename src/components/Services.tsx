import { motion } from "framer-motion";

import serviceImg from "@/assets/img-services.png";
import ServicesItems from "./ServicesItems";

function Services() {
  return (
    <>
      <div className="wrapper" id="services">
        <div className="flex flex-col items-center justify-between gap-5 lg:flex-row-reverse">
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 2 }}
            className="container-col"
          >
            <img
              src={serviceImg}
              alt="service-img"
              className="h-full w-full object-cover"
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
              Ui crypto <span className="text-primary font-bold">Services</span>
            </motion.h2>
            <motion.h3
              initial={{ y: -100, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="font-unbounded text-3xl"
            >
              Expert services to support your crypto journey
            </motion.h3>
            <motion.p
              initial={{ y: -100, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="mt-3 text-gray-400"
            >
              We provide a range of services to help you trade, secure, and
              manage your assets confidently.
            </motion.p>
            <div className="mt-10 flex flex-col gap-5">
              <ServicesItems />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Services;
