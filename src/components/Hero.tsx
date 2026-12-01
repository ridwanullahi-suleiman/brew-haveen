
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F8F5EF]"
    >
      <div className="mx-auto grid min-h-[700px] max-w-[1440px] items-center gap-12 px-6 py-16 md:grid-cols-2 md:px-16 md:py-20">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10"
        >
          <p className="mb-7 text-xs font-semibold uppercase tracking-[0.35em] text-[#99704D] sm:text-sm">
            A different kind of coffee experience
          </p>

          <h1 className="font-serif text-6xl leading-[0.98] tracking-tight text-[#302019] sm:text-7xl lg:text-[88px]">
            Slow Down.
            <span className="mt-2 block italic text-[#99704D]">
              Sip Better.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-8 text-[#77675D] sm:text-lg">
            From the first aroma to the final sip, discover coffee
            thoughtfully crafted to make every moment memorable.
          </p>

          {/* Action Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-6">
            <Link
              href="#menu"
              className="group inline-flex items-center gap-4 bg-[#302019] px-7 py-4 text-sm font-medium text-white transition duration-300 hover:bg-[#99704D]"
            >
              Explore Our Menu
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <Link
              href="#story"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#302019]"
            >
              <span className="border-b border-[#302019] pb-1 transition-colors group-hover:border-[#99704D] group-hover:text-[#99704D]">
                Discover Our Story
              </span>
              <ArrowDown size={17} />
            </Link>
          </div>

          {/* Brand Values */}
          <div className="mt-14 grid max-w-xl grid-cols-3 border-t border-[#302019]/15 pt-6">
            {[
              { number: "01", label: "QUALITY" },
              { number: "02", label: "CRAFT" },
              { number: "03", label: "EXPERIENCE" },
            ].map((item, index) => (
              <div
                key={item.number}
                className={`${
                  index !== 0 ? "border-l border-[#99704D]/50 pl-5 sm:pl-8" : ""
                }`}
              >
                <p className="font-serif text-4xl text-[#302019] sm:text-5xl">
                  {item.number}
                </p>
                <p className="mt-2 text-[10px] font-semibold tracking-[0.2em] text-[#77675D] sm:text-xs">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative min-h-[440px] sm:min-h-[560px]"
        >
          <div className="absolute inset-0 overflow-hidden rounded-tl-[180px] rounded-br-[180px]">
            <Image
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085"
              alt="Freshly prepared coffee in a warm café setting"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-1000 hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#302019]/35 via-transparent to-transparent" />
          </div>

          {/* Established Badge */}
          <div className="absolute right-0 top-8 bg-[#F8F5EF] px-7 py-4 shadow-lg">
            <p className="font-serif text-xl italic text-[#302019]">
              Est. 2026
            </p>
          </div>

          {/* Image Caption */}
          <div className="absolute -bottom-5 left-5 right-5 bg-[#F8F5EF] p-6 shadow-xl sm:-left-12 sm:right-12 sm:p-8">
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#99704D]">
              The Brew Haveen Experience
            </p>

            <h2 className="mt-2 font-serif text-2xl italic text-[#302019] sm:text-3xl">
              Every cup tells a story.
            </h2>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
