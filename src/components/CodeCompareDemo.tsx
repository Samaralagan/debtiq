import React from "react";
import { Compare } from "@/components/ui/compare";
import { motion } from "framer-motion";

export default function CodeCompareDemo() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#00F0FF08,transparent_50%)]" />
      
      <div className="max-w-7xl mx-auto relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-[#00F0FF]">See</span> The Difference
          </h2>
          <p className="text-xl text-muted-foreground font-mono max-w-2xl mx-auto">
            <span className="syntax-comment">// </span>
            Transform messy code into clean, maintainable excellence
          </p>
        </motion.div>

        {/* Compare Component */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full flex items-center justify-center [perspective:1000px] [transform-style:preserve-3d]"
        >
          <div
            style={{
              transform: "rotateX(8deg) translateZ(80px)",
            }}
            className="p-2 md:p-4 border-2 rounded-3xl bg-[#0A1929] border-[#00F0FF]/30 mx-auto w-full max-w-5xl shadow-[0_0_50px_rgba(0,240,255,0.3)]"
          >
            <Compare
              firstImage="/src/assets/code-refactor.jpg"
              secondImage="/src/assets/ai-analysis.jpg"
              firstImageClassName="object-cover object-left-top w-full"
              secondImageClassname="object-cover object-left-top w-full"
              className="w-full h-[400px] md:h-[600px] rounded-2xl"
              slideMode="hover"
              autoplay={true}
              autoplayDuration={3000}
            />
          </div>
        </motion.div>

        {/* Labels */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex items-center justify-between max-w-5xl mx-auto mt-8 px-8"
        >
          <div className="text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/30 rounded-full">
              <div className="w-2 h-2 rounded-full bg-red-500" />
              <span className="text-sm font-mono text-red-400">Before Analysis</span>
            </div>
            <p className="text-xs text-muted-foreground font-mono mt-2 ml-4">
              <span className="syntax-comment">// </span>
              Technical debt: High
            </p>
          </div>
          <div className="text-right">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-full">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span className="text-sm font-mono text-green-400">After Analysis</span>
            </div>
            <p className="text-xs text-muted-foreground font-mono mt-2 mr-4">
              <span className="syntax-comment">// </span>
              Optimized & Clean
            </p>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="grid grid-cols-3 gap-8 max-w-3xl mx-auto mt-16"
        >
          {[
            { value: "85%", label: "Code Quality Improved" },
            { value: "3x", label: "Faster Refactoring" },
            { value: "0", label: "Critical Issues" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold font-mono text-[#00F0FF] mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground font-mono">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
