import { servicesList } from "@/constants/constants";
import { motion } from "framer-motion";

function ServicesItems() {
  return servicesList.map((service, index) => (
    <motion.div
      key={index}
      initial={{ y: -100, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: 1.2 }}
      className="flex items-center gap-5 border-b border-gray-800 pb-5"
    >
      <img
        src={service.icon}
        alt={`service-${index}`}
        width={40}
        height={50}
        className="invert-50"
      />
      <h3 className="text-xl text-gray-400">{service.text}</h3>
    </motion.div>
  ));
}

export default ServicesItems;
