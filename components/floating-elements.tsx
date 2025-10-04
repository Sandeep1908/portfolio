"use client"

import { motion } from "framer-motion"

export function FloatingElements() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
      {/* Floating circles */}
      <motion.div
        className="absolute w-4 h-4 bg-blue-500/20 rounded-full"
        animate={{
          x: [0, 100, 0],
          y: [0, -100, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{ top: "10%", left: "10%" }}
      />
      <motion.div
        className="absolute w-6 h-6 bg-green-500/20 rounded-full"
        animate={{
          x: [0, -80, 0],
          y: [0, 120, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{ top: "20%", right: "15%" }}
      />
      <motion.div
        className="absolute w-3 h-3 bg-purple-500/20 rounded-full"
        animate={{
          x: [0, 60, 0],
          y: [0, -80, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{ bottom: "30%", left: "20%" }}
      />
      <motion.div
        className="absolute w-5 h-5 bg-orange-500/20 rounded-full"
        animate={{
          x: [0, -90, 0],
          y: [0, 70, 0],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{ bottom: "20%", right: "25%" }}
      />
    </div>
  )
}