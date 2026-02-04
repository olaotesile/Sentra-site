"use client";

import React from "react";
import { motion } from "framer-motion";

export const Hero = () => {
    return (
        <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#050505] text-white">
            {/* Grid Background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

            {/* Radial Gradient Overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_800px_at_50%_50%,#050505_0%,transparent_100%)] pointer-events-none"></div>

            <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
                {/* Main Headline */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="text-5xl md:text-7xl font-bold tracking-tight mb-8 text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60"
                >
                    Defense technology for
                    <br />
                    modern threats
                </motion.h1>

                {/* Subheadline */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                    className="text-lg md:text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed font-light"
                >
                    Sentra is a defense technology project leveraging artificial intelligence
                    and advanced scientific research for real time threat detection, community
                    intelligence, and rapid response systems.
                </motion.p>

                {/* Action Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                    className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center"
                >
                    <button className="px-8 py-3 bg-white text-black font-semibold tracking-wide text-sm uppercase hover:bg-zinc-200 transition-colors duration-200">
                        Explore Systems
                    </button>
                    <button className="px-8 py-3 border border-white/20 text-white font-semibold tracking-wide text-sm uppercase hover:bg-white/10 transition-colors duration-200 backdrop-blur-sm">
                        Contact Sales
                    </button>
                </motion.div>
            </div>

        
        </section>
    );
};
