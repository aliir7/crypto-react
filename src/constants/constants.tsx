import servicesIcon1 from "@/assets/services-icon-1.svg";
import servicesIcon2 from "@/assets/services-icon-2.svg";
import servicesIcon3 from "@/assets/services-icon-3.svg";
import peakIcon1 from "@/assets/peak-icon-1.svg";
import peakIcon2 from "@/assets/peak-icon-2.svg";
import peakIcon3 from "@/assets/peak-icon-3.svg";
import { BsCheck2Circle } from "react-icons/bs";
import type { FAQItem } from "@/types";

export const servicesList = [
  { icon: servicesIcon1, text: "Portfolio management" },
  { icon: servicesIcon2, text: "Security and compliance" },
  { icon: servicesIcon3, text: "24/7 customer support" },
];

export const featuresList = [
  {
    icon: <BsCheck2Circle className="text-2xl" />,
    text: "End-to-end encryption",
  },
  {
    icon: <BsCheck2Circle className="text-2xl" />,
    text: "Real-time analytics",
  },
  {
    icon: <BsCheck2Circle className="text-2xl" />,
    text: "Low transaction fees",
  },
  {
    icon: <BsCheck2Circle className="text-2xl" />,
    text: "High scalability",
  },
  {
    icon: <BsCheck2Circle className="text-2xl" />,
    text: "24/7 monitoring",
  },
  {
    icon: <BsCheck2Circle className="text-2xl" />,
    text: "Optimized for DeFi apps",
  },
  {
    icon: <BsCheck2Circle className="text-2xl" />,
    text: "User-friendly interface",
  },
  {
    icon: <BsCheck2Circle className="text-2xl" />,
    text: "Open-source integration",
  },
];

export const SupportsItems = [
  {
    icon: peakIcon1,
    title: "24/7 Support",
    description:
      "Need help? Get your requests solved quickly via support team.",
  },
  {
    icon: peakIcon2,
    title: "Community",
    description: "Join the conversations on our worldwide OKEx communities",
  },
  {
    icon: peakIcon3,
    title: "Academy",
    description: "Learn blockchain and crypto for free.",
  },
];

export const faqData: FAQItem[] = [
  {
    question: "How do I start trading on uicrypto?",
    answer:
      "Getting started with uicrypto is simple and user-friendly. First, sign up for an account using your email address or phone number. Next, complete the KYC (Know Your Customer) verification process to ensure compliance with regulations. Once verified, you can deposit funds securely and start trading cryptocurrencies immediately with our intuitive interface and step-by-step guides.",
  },
  {
    question: "What security measures does uicrypto use?",
    answer:
      "At uicrypto, your security is our top priority. We implement industry-leading security protocols including multi-layer encryption to protect your sensitive data, two-factor authentication (2FA) to add an extra layer of login security, and cold storage solutions to keep the majority of funds offline and safe from potential hacks. Our system is regularly audited to maintain the highest standards of protection.",
  },
  {
    question: "Can I access uicrypto on mobile?",
    answer:
      "Yes! uicrypto offers fully-featured mobile applications for both iOS and Android devices. Whether you are at home or on the move, you can easily monitor your portfolio, make trades, deposit funds, and manage your account from anywhere. The mobile app provides a seamless experience with real-time price tracking, alerts, and access to essential tools tailored for crypto traders.",
  },
  {
    question: "How fast are deposits and withdrawals on uicrypto?",
    answer:
      "uicrypto ensures that deposits and withdrawals are processed quickly and efficiently. Most cryptocurrency transactions are completed within minutes, depending on the network speed and coin type. Our platform supports a variety of payment methods and uses advanced algorithms to verify transactions securely while minimizing delays, so you always have fast and reliable access to your funds.",
  },
  {
    question: "Does uicrypto support staking and yield farming?",
    answer:
      "Absolutely! uicrypto offers multiple opportunities for users to grow their investments. Our staking pools allow you to lock in your assets and earn passive income through network rewards. Additionally, yield farming options provide users with advanced strategies to maximize returns by participating in liquidity pools and decentralized finance (DeFi) protocols—all through an easy-to-use interface designed for both beginners and experienced traders.",
  },
  {
    question: "Where can I find tutorials and support on uicrypto?",
    answer:
      "We understand that navigating the world of cryptocurrencies can be challenging, which is why uicrypto provides extensive resources to help you succeed. Our Help Center includes comprehensive guides, FAQs, and video tutorials covering everything from account setup to advanced trading strategies. For personalized assistance, our 24/7 live chat support team is always available to answer your questions and guide you through any issues you encounter.",
  },
];
