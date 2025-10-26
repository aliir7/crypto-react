import { featuresList } from "@/constants/constants";
import { motion } from "framer-motion";

function FeaturesItems() {
  return featuresList.map((feature, index) => (
    <motion.div
      key={index}
      initial={{ x: -100, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: 1.4 }}
      className="flex items-center gap-3"
    >
      {feature.icon}
      <p className="text-lg text-gray-400">{feature.text}</p>
    </motion.div>
  ));
}

export default FeaturesItems;
