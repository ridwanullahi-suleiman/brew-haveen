
"use client";

import { useState } from "react";
import { ArrowUpRight, Coffee } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const menuItems = [
  {
    name: "Velvet Latte",
    category: "SIGNATURE COFFEE",
    description: "Smooth espresso blended with silky steamed milk.",
    price: "$5.50",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=900",
  },
  {
    name: "Classic Cappuccino",
    category: "COFFEE CLASSICS",
    description: "Rich espresso topped with soft, velvety foam.",
    price: "$4.80",
    image:
      "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=900",
  },
  {
    name: "Caramel Macchiato",
    category: "HOUSE FAVOURITES",
    description: "Espresso, creamy milk and a touch of caramel.",
    price: "$5.90",
    image:
      "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=900",
  },
];

const categories = [
  "ALL",
  "SIGNATURE COFFEE",
  "COFFEE CLASSICS",
  "HOUSE FAVOURITES",
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("ALL");

  const filteredItems =
    activeCategory === "ALL"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <section
      id="menu"
      className="bg-[#F8F5EF] px-6 py-24 md:px-16 md:py-32"
    >
      <div className="mx-auto max-w-[1440px]">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end"
        >
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#99704D]" />
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#99704D]">
                Made With Passion
              </p>
            </div>

            <h2 className="mt-7 font-serif text-5xl leading-[1.08] text-[#302019] sm:text-6xl md:text-7xl">
              A taste of{" "}
              <span className="italic text-[#99704D]">something</span>
              <br />
              special.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-8 text-[#77675D] md:pb-2">
            Thoughtfully prepared favourites, crafted to make every visit
            a little more memorable. Find your next favourite cup.
          </p>
        </motion.div>

        {/* Category Filters */}
        <div className="mb-12 flex gap-3 overflow-x-auto pb-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={`shrink-0 border px-5 py-3 text-[10px] font-semibold tracking-[0.15em] transition-all duration-300 ${
                activeCategory === category
                  ? "border-[#302019] bg-[#302019] text-white"
                  : "border-[#D8CFC3] bg-transparent text-[#77675D] hover:border-[#99704D] hover:text-[#99704D]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Cards */}
        <motion.div
          layout
          className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.article
                layout
                key={item.name}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className="group"
              >
                {/* Product Image */}
                <div className="relative aspect-[4/5] overflow-hidden bg-[#EEE8DE]">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
                    style={{
                      backgroundImage: `url("${item.image}")`,
                    }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#302019]/30 via-transparent to-transparent opacity-60" />

                  <span className="absolute left-5 top-5 bg-[#F8F5EF] px-4 py-2 text-[10px] font-semibold tracking-[0.2em] text-[#302019]">
                    0{index + 1}
                  </span>

                  <div className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#F8F5EF] text-[#302019] opacity-0 transition-all duration-300 group-hover:opacity-100">
                    <Coffee size={19} />
                  </div>
                </div>

                {/* Product Details */}
                <div className="border-b border-[#302019]/15 pb-6 pt-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.23em] text-[#99704D]">
                        {item.category}
                      </p>

                      <h3 className="mt-3 font-serif text-3xl text-[#302019] transition-colors duration-300 group-hover:text-[#99704D]">
                        {item.name}
                      </h3>
                    </div>

                    <span className="pt-5 font-serif text-xl text-[#99704D]">
                      {item.price}
                    </span>
                  </div>

                  <p className="mt-4 max-w-xs text-sm leading-7 text-[#77675D]">
                    {item.description}
                  </p>

                  {/* WhatsApp Order */}
                  <a
                    href={`https://wa.me/2349156308048?text=${encodeURIComponent(
                      `Hello Brew Haveen! I'd like to order ${item.name} (${item.price}).`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/order mt-7 inline-flex items-center gap-3 border-b border-[#99704D] pb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#302019] transition-all hover:gap-5 hover:text-[#99704D]"
                  >
                    Order Now
                    <ArrowUpRight
                      size={16}
                      className="transition-transform group-hover/order:translate-x-1 group-hover/order:-translate-y-1"
                    />
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA */}
        <div className="mt-20 flex justify-center">
          <a
            href="#contact"
            className="group inline-flex items-center gap-5 border border-[#302019] px-8 py-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#302019] transition-all duration-300 hover:bg-[#302019] hover:text-white"
          >
            Explore the experience
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
