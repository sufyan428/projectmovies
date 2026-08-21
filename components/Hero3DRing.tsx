'use client';

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/lib/supabase";

interface CarouselItem {
  id: string;
  title: string;
  description: string | null;
  image_url: string;
}

export default function Hero3DRing() {
  const [items, setItems] = useState<CarouselItem[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    supabase
      .from("carousel")
      .select("*")
      .eq("is_active", true)
      .order("order_index")
      .then(({ data }) => {
        if (data) setItems(data);
      });
  }, []);

  return (
    <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-black">
      {/* 3D Ring */}
      <div className="absolute inset-0 z-10 select-none touch-none">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 scale-100 md:scale-90 sm:scale-75">
          <div
            ref={containerRef}
            className="relative w-full h-full cursor-grab active:cursor-grabbing"
          >
            <AnimatePresence>
              {items.map((item, index) => (
                <motion.div
                  key={item.id}
                  className="absolute w-[120%] h-full rounded-lg overflow-hidden
                             border border-purple-500/20
                             shadow-[0_15px_35px_rgba(0,0,0,0.8)]
                             transition-all duration-300"
                  whileHover={{
                    scale: 1.02,
                  }}
                >
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 opacity-0 hover:opacity-100 transition
                                  bg-gradient-to-br from-purple-500/10 to-orange-500/10" />

                  <img
                    src={item.image_url}
                    alt={item.title}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Hero Content */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20
                      max-w-xl text-center
                      bg-black/70 backdrop-blur-xl
                      border border-purple-500/30
                      rounded-2xl px-8 py-6">
        <h1 className="text-4xl font-bold mb-4
                       bg-gradient-to-r from-purple-500 to-orange-500
                       bg-clip-text text-transparent">
          Cinephile
        </h1>

        <p className="text-white/85 mb-6 text-lg">
          Discover movies beyond the mainstream.
        </p>

        <button
          className="relative px-7 py-3 rounded-full font-semibold uppercase tracking-wide
                     text-white
                     bg-gradient-to-r from-purple-500 to-orange-500
                     shadow-lg shadow-purple-500/30
                     transition-all duration-300
                     hover:-translate-y-1 hover:shadow-purple-500/40"
        >
          Explore Now
        </button>
      </div>
    </section>
  );
}

