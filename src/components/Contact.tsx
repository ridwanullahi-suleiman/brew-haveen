
"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Instagram,
} from "lucide-react";
import Link from "next/link";

const whatsappLink =
  "https://wa.me/2349156308048?text=Hello%20Brew%20Haveen!%20I'd%20love%20to%20make%20an%20enquiry.";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#302019] px-6 py-24 text-[#F8F5EF] md:px-16 md:py-32"
    >
      <div className="mx-auto max-w-[1440px]">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#C49A70]">
            We'd Love to Hear From You
          </p>

          <h2 className="mt-7 font-serif text-5xl leading-tight sm:text-6xl md:text-7xl">
            Your next favourite
            <span className="block italic text-[#C49A70]">
              cup awaits.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-[#D0C1B4] sm:text-base">
            Have a question, planning a visit or simply want to say hello?
            We'd love to hear from you. Let's make your next coffee moment
            memorable.
          </p>
        </motion.div>

        {/* Contact Cards */}
        <div className="mt-16 grid gap-5 md:grid-cols-3">

          {/* WhatsApp */}
          <motion.a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group border border-white/15 p-8 transition duration-300 hover:border-[#C49A70] hover:bg-white/[0.04]"
          >
            <MessageCircle
              size={27}
              className="text-[#C49A70]"
            />

            <h3 className="mt-8 font-serif text-2xl">
              Chat With Us
            </h3>

            <p className="mt-3 text-sm leading-7 text-[#C0B0A3]">
              Reach out directly for enquiries and orders.
            </p>

            <div className="mt-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#C49A70]">
              WhatsApp Us
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </div>
          </motion.a>

          {/* Email */}
          <motion.a
            href="mailto:hello@brewhaveen.com"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="group border border-white/15 p-8 transition duration-300 hover:border-[#C49A70] hover:bg-white/[0.04]"
          >
            <Mail
              size={27}
              className="text-[#C49A70]"
            />

            <h3 className="mt-8 font-serif text-2xl">
              Email Us
            </h3>

            <p className="mt-3 text-sm leading-7 text-[#C0B0A3]">
              For collaborations, feedback and general enquiries.
            </p>

            <div className="mt-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#C49A70]">
              Send an Email
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </div>
          </motion.a>

          {/* Location */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="border border-white/15 p-8"
          >
            <MapPin
              size={27}
              className="text-[#C49A70]"
            />

            <h3 className="mt-8 font-serif text-2xl">
              Visit Us
            </h3>

            <p className="mt-3 text-sm leading-7 text-[#C0B0A3]">
              A welcoming coffee experience, thoughtfully created for
              moments worth remembering.
            </p>

            <div className="mt-8 text-xs font-semibold uppercase tracking-[0.15em] text-[#C49A70]">
              Our Coffee Experience
            </div>
          </motion.div>
        </div>

        {/* Final CTA */}
        <div className="mt-20 border-y border-white/15 py-12 text-center">
          <p className="font-serif text-3xl italic sm:text-4xl">
            Good coffee. Good company. Good moments.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-4 bg-[#F8F5EF] px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#302019] transition hover:bg-[#C49A70]"
          >
            Let's Talk Coffee
            <ArrowUpRight size={17} />
          </a>
        </div>

        {/* Footer */}
        <footer className="flex flex-col items-center justify-between gap-7 pt-12 md:flex-row">

          <Link
            href="#home"
            className="font-serif text-2xl tracking-wide text-[#F8F5EF]"
          >
            BREW HAVEEN<span className="text-[#C49A70]">.</span>
          </Link>

          <p className="text-center text-xs text-[#B5A69A]">
            © 2026 Brew Haveen. Concept Project.
          </p>

          <a
            href="#home"
            className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[#C49A70] transition hover:text-white"
          >
            Back to Top
            <ArrowUpRight size={15} />
          </a>
        </footer>
      </div>
    </section>
  );
}
