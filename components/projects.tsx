"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Github, Sparkles } from "lucide-react"
import Image from "next/image"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const projects = [
    {
      title: "EchoGen AI",
      description:
        "AI-powered image generation application using Next.js and Llama 3.2 LLM for advanced visual content creation. Features innovative memory retention system that ensures consistent image generation by storing and applying attributes from previously created visuals.",
      image: "/images/projects/ai-image.png",
      technologies: ["Next.js", "Llama 3.2 LLM", "Tailwind CSS", "AI/ML"],
      githubUrl: "https://github.com/sandeepyadav/echogen-ai",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      title: "Sparkle CRM Platform",
      description:
        "Comprehensive SaaS platform tailored for jewelry businesses, featuring customer data management, invoice tracking, and operational information organization. Successfully deployed with a jewellery shop managing 7000+ customers with high satisfaction.",
      image: "/crm-dashboard-for-jewelry-business.jpg",
      technologies: ["Supabase", "Next.js", "Bootstrap", "Prisma"],
      githubUrl: "https://github.com/sandeepyadav/sparkle-crm",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      title: "Daily Login Rewards System",
      description:
        "Gamified reward system for Junglee Rummy and Poker with streak tracking, push notifications, and dynamic reward mapping. Achieved 27% uplift in new user retention through engaging UI and seamless user experience.",
      image: "/gamified-rewards-dashboard.jpg",
      technologies: ["React.js", "TypeScript", "Redux", "Gamification"],
      gradient: "from-orange-500 to-amber-500",
    },
    {
      title: "IPL Campaign Platform",
      description:
        "'The Great Winnings Playground' campaign platform managing 5M+ visits during IPL season. Features include spin wheels, slot machines, quiz rewards, and real-time leaderboards with optimized performance.",
      image: "/ipl-gaming-campaign-interface.jpg",
      technologies: ["Next.js", "React.js", "Performance Optimization", "Real-time Updates"],
      gradient: "from-pink-500 to-rose-500",
    },
  ]

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, scale: 0.9 },
    show: { opacity: 1, scale: 1 },
  }

  return (
    <section id="projects" className="py-20 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-1/4 w-96 h-96 bg-green-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-green-500 mb-4">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">Featured Projects</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A selection of my work showcasing scalable applications, AI integration, and high-impact features
            </p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            animate={isInView ? "show" : "hidden"}
            className="grid md:grid-cols-2 gap-8"
          >
            {projects.map((project, index) => (
              <motion.div key={index} variants={item}>
                <motion.div whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 300 }}>
                  <Card className="overflow-hidden group h-full flex flex-col hover:shadow-2xl transition-all duration-300 relative border-2">
                  <div
                    className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br ${project.gradient} blur-xl -z-10`}
                  />

                  <div className="relative h-48 bg-muted overflow-hidden">
                    <Image
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-t ${project.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}
                    />
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed flex-1 text-sm">{project.description}</p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-105"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex gap-3">
                      {project.githubUrl && (
                        <Button variant="outline" size="sm" asChild className="flex-1 bg-transparent">
                          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                            <Github className="h-4 w-4 mr-2" />
                            View Code
                          </a>
                        </Button>
                      )}
                    </div>
                    </div>
                  </Card>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
