"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Globe, Server, Wrench, Code, Brain, Sparkles } from "lucide-react"

export function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const skillCategories = [
    {
      title: "Frontend",
      icon: Globe,
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-500/10",
      iconColor: "text-blue-500",
      skills: [
        { name: "HTML" },
        { name: "CSS" },
        { name: "JavaScript" },
        { name: "React.js" },
        { name: "Next.js" },
        { name: "TailwindCSS" },
        { name: "Redux" },
        { name: "Tenstack Query" },
        { name: "Chart.js" },
      ],
    },
    {
      title: "Backend",
      icon: Server,
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-green-500/10",
      iconColor: "text-green-500",
      skills: [
        { name: "Node.js" },
        { name: "Express.js" },
        { name: "MongoDB" },
        { name: "Supabase" },
        { name: "PostgreSQL" },
        { name: "AWS" },
        { name: "REST API" },
      ],
    },
    {
      title: "Tools",
      icon: Wrench,
      color: "from-orange-500 to-amber-500",
      bgColor: "bg-orange-500/10",
      iconColor: "text-orange-500",
      skills: [
        { name: "JIRA" },
        { name: "Docker" },
        { name: "VS Code" },
        { name: "Cursor" },
        { name: "Postman" },
        { name: "Git" },
        { name: "Webpack" },
        { name: "GitHub Copilot" },
      ],
    },
    {
      title: "Programming",
      icon: Code,
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-500/10",
      iconColor: "text-purple-500",
      skills: [
        { name: "JavaScript" },
        { name: "TypeScript" },
        { name: "Java SE" },
        { name: "Data Structures" },
        { name: "Algorithms" },
        { name: "Synchronization" },
      ],
    },
    {
      title: "AI Development",
      icon: Brain,
      color: "from-indigo-500 to-purple-500",
      bgColor: "bg-indigo-500/10",
      iconColor: "text-indigo-500",
      skills: [
        { name: "AI Code Generation" },
        { name: "GitHub Copilot" },
        { name: "Cursor AI" },
        { name: "LLM Integration" },
        { name: "Prompt Engineering" },
      ],
    },
  ]

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <section id="skills" className="py-20 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-green-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 mb-4">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">Skills & Technologies</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A comprehensive toolkit for building modern, scalable web applications
            </p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            animate={isInView ? "show" : "hidden"}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {skillCategories.map((category) => {
              const Icon = category.icon
              return (
                <motion.div key={category.title} variants={item}>
                  <Card className="p-6 h-full hover:shadow-xl transition-all duration-300 group relative overflow-hidden border-2">
                    <div
                      className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br ${category.color} blur-xl -z-10`}
                    />

                    <div
                      className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${category.bgColor} mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className={`w-6 h-6 ${category.iconColor}`} />
                    </div>

                    <h3 className="text-xl font-semibold mb-4">{category.title}</h3>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <motion.div
                          key={skill.name}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                          transition={{ duration: 0.3, delay: Math.random() * 0.5 }}
                        >
                          <Badge
                            variant="secondary"
                            className={`hover:bg-gradient-to-r hover:${category.color} hover:text-black transition-all duration-300 hover:scale-105 cursor-default`}
                          >
                            {skill.name}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
