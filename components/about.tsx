"use client"

import { Card } from "@/components/ui/card"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-20 bg-muted/30" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold mb-8 text-center"
          >
            About Me
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="p-6 sm:p-8">
              <div className="space-y-6 text-lg leading-relaxed">
                <p>
                  I'm a Software Development Engineer at Junglee Games with a proven track record of delivering
                  high-impact features that drive user engagement and business growth. Currently leading frontend
                  development for Junglee Rummy and Junglee Poker, where I've achieved a 27% uplift in new user
                  retention through innovative reward systems.
                </p>

                <p>
                  My expertise spans across React.js, Next.js, TypeScript, and modern frontend technologies. I've
                  successfully managed large-scale campaigns handling 5M+ visits and optimized website performance from
                  sub-60 to 85+ scores. I specialize in building gamified features, real-time dashboards, and
                  conversion-optimized interfaces.
                </p>

                <p>
                  With experience at Velozity Global Solutions and ITSC Technologies, I've developed AI-powered
                  applications, SaaS platforms, and 50+ landing pages. I'm passionate about creating scalable,
                  performant web applications and continuously learning new technologies to solve complex problems.
                </p>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
