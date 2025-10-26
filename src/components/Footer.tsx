import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { BsGithub, BsInstagram, BsTwitterX } from "react-icons/bs";
import appStoreImg from "@/assets/app-store.svg";
import playStoreImg from "@/assets/google-store.svg";

function Footer() {
  return (
    <>
      <footer className="border-t border-gray-700 px-[8%] pt-[3%] pb-10 lg:px-[16%]">
        <div className="grid grid-cols-1 gap-10 pb-10 md:grid-cols-2 lg:grid-cols-4">
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="flex flex-col"
          >
            <Link to="/" className="font-unbounded text-3xl font-bold">
              <span className="text-primary">ui</span>cryp
              <span className="text-primary">to</span>
            </Link>
            <p className="mt-5 text-xs text-gray-400">
              Take your crypto venture to the next level with Crypgo Framer, the
              perfect template for startups and blockchain solutions.
            </p>
            <div className="social-icon mt-5 flex items-center gap-5">
              <BsTwitterX className="hover:text-primary cursor-pointer text-xl transition-all duration-300 hover:-translate-y-1" />
              <BsInstagram className="hover:text-primary cursor-pointer text-xl transition-all duration-300 hover:-translate-y-1" />
              <BsGithub className="hover:text-primary cursor-pointer text-xl transition-all duration-300 hover:-translate-y-1" />
            </div>
          </motion.div>
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="flex flex-col ps-0 lg:ps-20"
          >
            <h3 className="font-unbounded mb-5 text-xl">Links</h3>
            <div className="flex flex-col gap-2 text-sm text-gray-500">
              <a
                href="#why-uicrypto"
                className="hover:text-primary transition-all duration-300 hover:ps-2"
              >
                Why Uicrypto
              </a>
              <a
                href="#benefits"
                className="hover:text-primary transition-all duration-300 hover:ps-2"
              >
                Benefits
              </a>
              <a
                href="#services"
                className="hover:text-primary transition-all duration-300 hover:ps-2"
              >
                Services
              </a>
              <a
                href="#features"
                className="hover:text-primary transition-all duration-300 hover:ps-2"
              >
                Features
              </a>
              <a
                href="#faqs"
                className="hover:text-primary transition-all duration-300 hover:ps-2"
              >
                FAQs
              </a>
            </div>
          </motion.div>
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 1.2 }}
            className="flex flex-col ps-0 lg:ps-20"
          >
            <h3 className="font-unbounded mb-5 text-xl">Other Links</h3>
            <div className="flex flex-col gap-2 text-sm text-gray-500">
              <a
                href="#"
                className="hover:text-primary transition-all duration-300 hover:ps-2"
              >
                Terms
              </a>
              <a
                href="#"
                className="hover:text-primary transition-all duration-300 hover:ps-2"
              >
                Disclosures
              </a>
              <a
                href="#"
                className="hover:text-primary transition-all duration-300 hover:ps-2"
              >
                Latest News
              </a>
            </div>
          </motion.div>
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 1.4 }}
            className="flex flex-col ps-0 lg:ps-20"
          >
            <h3 className="font-unbounded mb-5 text-lg">Download App</h3>
            <div className="flex flex-col gap-2 text-sm text-gray-500">
              <img src={playStoreImg} alt="PlayStore" />
              <img src={appStoreImg} alt="AppStore" />
            </div>
          </motion.div>
        </div>
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="border-t border-gray-600 pt-10"
        >
          <p className="text-center text-xs text-gray-500">
            © {new Date().getFullYear()}. All Rights Reserved By{" "}
            <a
              href="https://www.alirezaeii.ir/"
              target="_blank"
              aria-label="developer"
              className="text-primary hover:text-primary/80 text-xs font-bold transition-all duration-300"
            >
              ALI REZAEI
            </a>
          </p>
        </motion.div>
      </footer>
    </>
  );
}

export default Footer;
