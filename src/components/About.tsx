
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function About() {
  return (
    <section
      id="story"
      className="overflow-hidden bg-[#EEE8DE] px-6 py-24 md:px-16 md:py-32"
    >
      <div className="mx-auto grid max-w-[1440px] items-center gap-16 lg:grid-cols-2 lg:gap-24">
        {/* Image Composition */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative h-[430px] overflow-hidden sm:h-[560px]">
            <Image
              src="/images/coffee-story.jpg"
              alt="Freshly prepared coffee in a beautiful café"
              fill
              priority={false}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>

          {/* Decorative Label */}
          <div className="absolute -bottom-7 -right-3 bg-[#302019] px-8 py-7 text-white sm:-right-8 sm:px-10">
            <p className="font-serif text-4xl italic">01.</p>
            <p className="mt-2 text-[10px] uppercase tracking-[0.25em] text-[#D9B994]">
              Made with intention
            </p>
          </div>

          <div className="absolute -left-4 -top-4 h-28 w-28 border-l border-t border-[#99704D] sm:-left-8 sm:-top-8" />
        </motion.div>

        {/* Story Content */}
        <motion.div
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="pt-8 lg:pt-0"
        >
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.35em] text-[#99704D]">
            A little about us
          </p>

          <h2 className="font-serif text-5xl leading-[1.08] tracking-tight text-[#302019] sm:text-6xl">
            More Than Coffee.
            <span className="mt-2 block italic text-[#99704D]">
              A Feeling.
            </span>
          </h2>

          <div className="mt-8 h-px w-20 bg-[#99704D]" />

          <p className="mt-8 text-base leading-8 text-[#77675D]">
            At Brew Haveen, we believe the best moments are often found in
            the simplest things: a beautifully prepared cup of coffee,
            meaningful conversations and a little time to slow down.
          </p>

          <p className="mt-5 text-base leading-8 text-[#77675D]">
            Our idea is simple. Bring together quality, creativity and
            thoughtful hospitality to create a coffee experience worth
            coming back to.
          </p>

          {/* Brand Values */}
          <div className="mt-10 grid grid-cols-2 gap-8 border-t border-[#302019]/15 pt-8">
            <div>
              <h3 className="font-serif text-2xl text-[#302019]">
                Quality First
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#77675D]">
                Thoughtfully prepared, beautifully served.
              </p>
            </div>

            <div>
              <h3 className="font-serif text-2xl text-[#302019]">
                Made to Connect
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#77675D]">
                A welcoming space for life's little moments.
              </p>
            </div>
          </div>

          <Link
            href="#menu"
            className="group mt-10 inline-flex items-center gap-3 border-b border-[#302019] pb-2 text-sm font-semibold text-[#302019] transition hover:border-[#99704D] hover:text-[#99704D]"
          >
            Explore What We Offer
            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
