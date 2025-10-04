"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Briefcase, Calendar, MapPin } from "lucide-react"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const experiences = [
    {
      title: "Software Development Engineer I",
      company: "Junglee Games",
      location: "Gurugram, Haryana",
      period: "Apr 2025 - Present",
      description: [
        "Led Daily Login Rewards frontend development for Junglee Rummy and Junglee Poker with streak tracking and notifications, achieving 27% uplift in new user Cash Gameplay Retention",
        "Developed 'The Great Winnings Playground' IPL campaign managing 5M+ visits during 2-month season",
        "Implemented gamified marketing features including spin wheels, slot machines, and quiz rewards",
        "Optimized website performance from <60 to 85+ performance scores",
        "Built unified React.js dashboard consolidating 4 internal backend systems, reducing task-switching time by ~40%",
      ],
      technologies: ["React.js", "Next.js", "TypeScript", "Performance Optimization", "Gamification"],
    },
    {
      title: "Frontend Developer",
      company: "Velozity Global Solutions Pvt Ltd",
      location: "Bengaluru, KA",
      period: "Jul 2023 - Mar 2025",
      description: [
        "Developed AI-powered job board interface with ML APIs for intelligent resume parsing and job recommendations",
        "Built interactive SaaS analytics dashboard with Next.js SSR and custom data visualization",
        "Crafted 50+ conversion-optimized landing pages with Tailwind CSS",
        "Architected scalable frontend applications using Next.js SSG and TypeScript",
        "Enhanced application performance via code splitting, lazy loading, and SEO optimization",
      ],
      technologies: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Prisma", "Express.js"],
    },
    {
      title: "Web Developer Intern",
      company: "ITSC Technologies",
      location: "Bhopal, MP",
      period: "Mar 2023 - Jun 2023",
      description: [
        "Developed RESTful APIs using Node.js and Express.js, improving performance by 25%",
        "Built 30+ reusable components with React.js",
        "Implemented JWT-based authentication with role-based access control",
        "Optimized API performance and reduced bundle size by 30%",
      ],
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "REST API"],
    },
  ]

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0 },
  }

  return (
    <section id="experience" className="py-20 bg-muted/30" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold mb-12 text-center"
          >
            Work Experience
          </motion.h2>

          <motion.div
            variants={container}
            initial="hidden"
            animate={isInView ? "show" : "hidden"}
            className="space-y-6"
          >
            {experiences.map((exp, index) => (
              <motion.div key={index} variants={item}>
                <Card className="p-6 hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-xl font-semibold mb-2">{exp.title}</h3>
                      <div className="flex flex-col gap-2 text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Briefcase className="h-4 w-4" />
                          <span>{exp.company}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground whitespace-nowrap">
                      <Calendar className="h-4 w-4" />
                      <span className="text-sm">{exp.period}</span>
                    </div>
                  </div>

                  <ul className="space-y-2 mb-4 text-muted-foreground leading-relaxed">
                    {exp.description.map((point, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-primary mt-1.5">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <Badge key={tech} variant="outline">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
