
"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight, MessageCircle } from "lucide-react";

const links = [
  { name: "Home", href: "#home" },
  { name: "Our Story", href: "#story" },
  { name: "Menu", href: "#menu" },
  { name: "Contact", href: "#contact" },
];

const whatsappLink =
  "https://wa.me/2349156308048?text=Hello%20Brew%20Haveen!%20I'd%20love%20to%20make%20an%20enquiry.";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#302019]/10 bg-[#F8F5EF]/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-4 md:px-16">

        {/* Brand Logo */}
        <Link
          href="#home"
          onClick={() => setIsOpen(false)}
          aria-label="Brew Haveen Home"
          className="flex shrink-0 items-center"
        >
          <Image
            src="/brand/logo.svg"
            alt="Brew Haveen"
            width={190}
            height={60}
            priority
            className="h-auto w-[145px] sm:w-[175px]"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-10 md:flex">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="relative text-sm text-[#65574E] transition hover:text-[#99704D]"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-3 bg-[#302019] px-6 py-3 text-sm text-white transition hover:bg-[#99704D] md:flex"
        >
          <MessageCircle size={16} />
          Book a Table
          <ArrowUpRight size={16} />
        </a>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          className="p-2 text-[#302019] md:hidden"
        >
          {isOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* Animated Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-t border-[#302019]/10 bg-[#F8F5EF] md:hidden"
          >
            <div className="flex flex-col gap-7 px-6 py-8">
              {links.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.06 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="font-serif text-2xl text-[#302019] transition hover:text-[#99704D]"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}

              {/* Mobile WhatsApp CTA */}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="mt-2 flex items-center justify-center gap-3 bg-[#302019] px-6 py-4 text-sm text-white transition hover:bg-[#99704D]"
              >
                <MessageCircle size={17} />
                Book a Table
                <ArrowUpRight size={17} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
