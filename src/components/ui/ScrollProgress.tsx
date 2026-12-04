"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
    const { scrollYProgress } = useScroll();
    
    // Spring physics make the bar progress feel fluid, not robotic
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <motion.div
            className="fixed top-0 left-0 right-0 h-[2.5px] bg-emerald-500 origin-left z-[9999]"
            style={{ scaleX }}
        />
    );
}
