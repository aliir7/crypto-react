import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/autoplay";

import { motion } from "framer-motion";

import brandImg1 from "@/assets/brand-logo-1.svg";
import brandImg2 from "@/assets/brand-logo-2.svg";
import brandImg3 from "@/assets/brand-logo-3.svg";
import brandImg4 from "@/assets/brand-logo-4.svg";
import brandImg5 from "@/assets/brand-logo-5.svg";

import cryptoIcon1 from "@/assets/crypto-icon-1.svg";
import cryptoIcon2 from "@/assets/crypto-icon-2.svg";
import cryptoIcon3 from "@/assets/crypto-icon-3.svg";
import cryptoIcon4 from "@/assets/crypto-icon-4.svg";
import cryptoIcon5 from "@/assets/crypto-icon-5.svg";
import cryptoIcon6 from "@/assets/crypto-icon-6.svg";

type CryptoCoin = {
  icon: string;
  name: string;
  pair: string;
  price: string;
};

function CryptoCoins() {
  const brands: string[] = [
    brandImg1,
    brandImg2,
    brandImg3,
    brandImg4,
    brandImg5,
    brandImg1,
    brandImg2,
  ];

  const featured: CryptoCoin[] = [
    {
      icon: cryptoIcon1,
      name: "Bitcoin",
      pair: "BTC/USD",
      price: "$113982",
    },
    {
      icon: cryptoIcon2,
      name: "Ethereum",
      pair: "ETH/USD",
      price: "$4422.27",
    },
    {
      icon: cryptoIcon3,
      name: "Polkadot",
      pair: "DOT/USD",
      price: "$4.19",
    },
    {
      icon: cryptoIcon4,
      name: "Litecoin",
      pair: "LTC/USD",
      price: "$116.7",
    },
    {
      icon: cryptoIcon5,
      name: "Cardano",
      pair: "ADA/USD",
      price: "$1.33",
    },
    {
      icon: cryptoIcon6,
      name: "Ripple",
      pair: "XRP/USD",
      price: "$0.89",
    },
  ];

  return (
    <>
      {/* featured */}
      <div className="mt-[5%] px-[8%] py-10 lg:px-[16%]">
        <div className="mb-10 text-center">
          <motion.h3
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="text-2xl font-semibold"
          >
            Featured{" "}
            <span className="text-primary capitalize">crypto coins</span>
          </motion.h3>
          <motion.h2
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="mt-3 text-3xl font-bold"
          >
            Top crypto coins updates
          </motion.h2>
        </div>
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <Swiper
            spaceBetween={20}
            slidesPerView={4}
            loop={true}
            autoplay={{
              delay: 2000,
              disableOnInteraction: false,
            }}
            modules={[Autoplay]}
            breakpoints={{
              1200: { slidesPerView: 4 },
              991: { slidesPerView: 3 },
              767: { slidesPerView: 2 },
              576: { slidesPerView: 1 },
              0: { slidesPerView: 1 },
            }}
          >
            {featured.map((coin, index) => (
              <SwiperSlide key={index} className="p-4">
                <div className="cursor-pointer rounded-lg border border-transparent bg-[#181c248d] p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:border-[#f29e3a] hover:bg-[#181c24]">
                  <div className="mb-4 flex justify-center">
                    <img
                      src={coin.icon}
                      alt={coin.name}
                      className="feature-icon"
                      width={50}
                      height={50}
                    />
                  </div>
                  <h4 className="font-unbounded text-xl font-semibold">
                    {coin.name}
                  </h4>
                  <p className="text-sm text-gray-400">{coin.pair}</p>
                  <p className="mt-2 text-xl font-semibold">{coin.price}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>

      {/* brands */}
      <div className="my-[5%] px-[8%] py-10 lg:px-[16%]">
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="title py-10 text-center"
        >
          <h3 className="text-2xl font-semibold">
            Trusted Across Major{" "}
            <span className="text-primary font-bold">Crypto Markets</span>
          </h3>
        </motion.div>
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.9 }}
        >
          <Swiper
            spaceBetween={50}
            slidesPerView={5}
            loop={true}
            autoplay={{
              delay: 1500,
              disableOnInteraction: false,
            }}
            modules={[Autoplay]}
            breakpoints={{
              1200: { slidesPerView: 5 },
              991: { slidesPerView: 4 },
              767: { slidesPerView: 4 },
              576: { slidesPerView: 3 },
              0: { slidesPerView: 3 },
            }}
          >
            {brands.map((brand, index) => (
              <SwiperSlide
                className="flex cursor-pointer items-center"
                key={index}
              >
                <img
                  src={brand}
                  alt={`brand ${index + 1}`}
                  width={150}
                  height={60}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </>
  );
}

export default CryptoCoins;
