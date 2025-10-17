"use client";
import React, { JSX } from "react";

import { motion } from "framer-motion";
import Image from "next/image";

export default function NelsonMandelaPage(): JSX.Element {
  return (
    <main className="relative min-h-screen overflow-hidden font-sans text-gray-900">
      {/* Animated Gradient Background */}
      <motion.div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-br from-yellow-200 via-orange-200 to-red-200"
        animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        style={{ backgroundSize: "200% 200%", zIndex: 0 }}
      />

      {/* Main Content */}
      <section className="relative z-10 flex flex-col items-center text-center px-6 py-16 space-y-24">
        {/* Home Section */}
        <div id="home" className="space-y-4">
          <h1 className="text-5xl font-extrabold text-orange-700 drop-shadow-md">
            Nelson Mandela
          </h1>
          <p className="text-lg max-w-2xl text-gray-700">
            A global symbol of peace, forgiveness, and leadership — Nelson Mandela inspired the world
            with his courage and vision for equality.
          </p>
          <Image
            src="/ne1.jpg"
            alt="Nelson Mandela"
            width={400}
            height={400}
            className="rounded-2xl shadow-lg mx-auto border-4 border-orange-400"
          />
        </div>

        {/* About Section */}
        <div id="about" className="space-y-4">
          <h2 className="text-3xl font-semibold text-red-700">About Nelson Mandela</h2>
          <p className="max-w-3xl mx-auto text-gray-800 leading-relaxed">
            Nelson Mandela was born in 1918 in South Africa. He spent 27 years in prison fighting
            against racial segregation. After his release, he became South Africa’s first Black
            president and led the country toward unity, equality, and democracy. His life remains an
            enduring example of hope and freedom.
          </p>
          <Image
            src="/ne2.jpg"
            alt="Nelson Mandela Speaking"
            width={400}
            height={400}
            className="rounded-2xl shadow-md mx-auto border-4 border-yellow-400"
          />
        </div>

        {/* Contact Section */}
        <div id="contact" className="space-y-4">
          <h2 className="text-3xl font-semibold text-yellow-700">Contact</h2>
          <p className="text-gray-800">
            Created by <b className="text-orange-700">Samra Manak</b>
          </p>
          <p>📞 </p>
          <p>✉️ samramanak52@gmail.com</p>
        </div>
      </section>
    </main>
  );
}
