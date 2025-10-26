"use client"

import { useLanguage } from "@/contexts/language-context"
import Image from "next/image"
import { useEffect, useState } from "react"
import { Github, ExternalLink } from "lucide-react"

interface ProjectItem {
  id: string
  title: string
  description: string
  image: string
  githubLink: string
  techStack: string[]
  delay: number
}

const analyticsProjects: ProjectItem[] = [
  {
    id: "sales-dashboard",
    title: "Sales Performance Dashboard",
    description: "Interactive Power BI dashboard analyzing quarterly sales trends and regional performance metrics",
    image: "/sales-dashboard-power-bi-analytics.jpg",
    githubLink: "https://github.com/rutujakalaskar/sales-dashboard",
    techStack: ["Power BI", "SQL", "Excel"],
    delay: 0,
  },
  {
    id: "customer-analytics",
    title: "Customer Segmentation Analysis",
    description: "Python-based customer segmentation using clustering algorithms with visualization dashboards",
    image: "/customer-segmentation-data-analysis.jpg",
    githubLink: "https://github.com/rutujakalaskar/customer-segmentation",
    techStack: ["Python", "Pandas", "Matplotlib"],
    delay: 100,
  },
  {
    id: "inventory-optimization",
    title: "Inventory Optimization Model",
    description: "SQL-based inventory analysis with predictive modeling for stock optimization",
    image: "/inventory-management-analytics.jpg",
    githubLink: "https://github.com/rutujakalaskar/inventory-optimization",
    techStack: ["SQL", "Python", "Power BI"],
    delay: 200,
  },
  {
    id: "financial-reporting",
    title: "Financial Reporting System",
    description: "Automated financial reporting dashboard with real-time data updates and variance analysis",
    image: "/financial-reporting-dashboard.png",
    githubLink: "https://github.com/rutujakalaskar/financial-reporting",
    techStack: ["Excel", "SQL", "Power BI"],
    delay: 300,
  },
  {
    id: "marketing-analytics",
    title: "Marketing Campaign Analytics",
    description: "Comprehensive analysis of marketing campaign performance with ROI calculations and insights",
    image: "/marketing-analytics-campaign-performance.jpg",
    githubLink: "https://github.com/rutujakalaskar/marketing-analytics",
    techStack: ["Python", "SQL", "Tableau"],
    delay: 150,
  },
  {
    id: "hr-analytics",
    title: "HR Analytics Dashboard",
    description: "Employee performance and retention analytics with predictive attrition modeling",
    image: "/hr-analytics-employee-dashboard.jpg",
    githubLink: "https://github.com/rutujakalaskar/hr-analytics",
    techStack: ["Power BI", "SQL", "Python"],
    delay: 250,
  },
]

export default function PortfolioSection() {
  const { t } = useLanguage()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section
      id="portfolio"
      className="py-16 md:py-24 bg-gradient-to-b from-black to-gray-900/80 relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 animate-fadeInUp">
            Data Analytics Projects
          </h2>
          <p
            className="text-lg md:text-xl text-white/75 max-w-3xl mx-auto animate-fadeInUp mb-8"
            style={{ animationDelay: "0.2s" }}
          >
            Showcasing real-world data analytics projects with Power BI dashboards, SQL queries, and Python analysis
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {analyticsProjects.map((project, index) => (
            <div
              key={project.id}
              className={`group block relative overflow-hidden rounded-xl transform transition-all duration-700 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
              style={{
                transitionDelay: `${project.delay}ms`,
              }}
            >
              <div className="glass relative overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/30 rounded-xl flex flex-col h-full">
                <div className="relative overflow-hidden aspect-[4/3]">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={`${project.title} - Data Analytics Project`}
                    fill
                    className="object-cover transition-all duration-500 group-hover:scale-110 group-hover:brightness-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />
                </div>

                <div className="p-4 md:p-5 flex flex-col flex-grow">
                  <h3 className="text-white font-bold text-base md:text-lg mb-2 group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-white/70 text-sm mb-4 flex-grow">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="inline-block bg-blue-500/20 text-blue-300 text-xs px-3 py-1 rounded-full border border-blue-500/30 hover:border-blue-500/60 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-sm font-medium"
                  >
                    <Github className="w-4 h-4" />
                    View on GitHub
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
