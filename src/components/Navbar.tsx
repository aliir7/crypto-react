import { Link } from "@tanstack/react-router";
import { useEffect, useEffectEvent, useRef, useState } from "react";

type NavLink = {
  label: string;
  href: string;
};

const navLinks: NavLink[] = [
  {
    label: "Why UICrypto",
    href: "#why-uicrypto",
  },
  {
    label: "Benefits",
    href: "#benefits",
  },
  {
    label: "Services",
    href: "#services",
  },
  {
    label: "Features",
    href: "#features",
  },
  {
    label: "FAQs",
    href: "#faqs",
  },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const [menuHeight, setMenuHeight] = useState<string>("0px");

  useEffect(() => {
    if (menuRef.current) {
      setMenuHeight(isOpen ? `${menuRef.current.scrollHeight}px` : "0px");
    }
  }, [isOpen]);

  //scroll handler
  const handleScroll = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      const yOffset = -80;
      const y =
        element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };
  return (
    <nav className="fixed top-0 left-0 z-50 w-full bg-[#0000003f] shadow-md backdrop-blur-lg">
      <div className="flex items-center justify-between px-[8%] py-8 lg:px-[16%]">
        <div className="shrink-0">
          <Link to="/" className="font-unbounded text-3xl font-bold">
            <span className="text-primary">ui</span>cryp
            <span className="text-primary">to</span>
          </Link>
        </div>
        <div className="hidden space-x-8 md:flex">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleScroll(link.href)}
              className="hover:text-primary nav-links cursor-pointer rounded-2xl p-2 font-medium text-white transition"
            >
              {link.label}
            </button>
          ))}
        </div>
        <div className="hidden md:block">
          <a href="https://calendly.com">
            <button
              onClick={() => handleScroll("#book")}
              className="hover:bg-primary cursor-pointer rounded-md border border-white px-5 py-2 pb-2 font-semibold text-white transition-all duration-300 hover:border-transparent hover:text-white"
            >
              Book Now
            </button>
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
