import { motion } from "motion/react";
import { useInView } from "../hooks/useInView";
import {
  Code,
  Palette,
  Server,
  Database,
  Cloud,
  GitBranch,
  Wrench,
  BookOpen,
  Zap,
} from "lucide-react";

export function Skills() {
  const { ref, isInView } = useInView();

  const skillCategories = [
    {
      category: "Programming Languages",
      icon: Code,
      skills: ["Java", "JavaScript", "Python", "SQL"],
      color: "from-blue-500 to-cyan-500",
    },
    {
      category: "Frontend Technologies",
      icon: Palette,
      skills: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "React.js",
        "Responsive Design",
        "Material UI",
      ],
      color: "from-purple-500 to-pink-500",
    },
    {
      category: "Backend Development",
      icon: Server,
      skills: ["REST API", "Spring Boot"],
      color: "from-pink-500 to-rose-500",
    },
    {
      category: "Database Technologies",
      icon: Database,
      skills: ["MySQL", "MongoDB", "CRUD Operations", "Query Writing"],
      color: "from-cyan-500 to-blue-500",
    },
    {
      category: "Cloud & DevOps",
      icon: Cloud,
      skills: ["AWS S3", "AWS Lambda", "Serverless"],
      color: "from-indigo-500 to-purple-500",
    },
    {
      category: "Version Control",
      icon: GitBranch,
      skills: ["Git", "GitHub", "Branching", "Collaboration"],
      color: "from-orange-500 to-red-500",
    },
    {
      category: "Tools & Platforms",
      icon: Wrench,
      skills: [
        "VS Code",
        "Eclipse",
        "Postman",
        "Jupyter Notebook",
        "Apache NetBeans",
        "MySQL Workbench",
      ],
      color: "from-green-500 to-teal-500",
    },
    {
      category: "Core CS Fundamentals",
      icon: BookOpen,
      skills: ["Data Structures", "Algorithms", "OOP", "DBMS", "Operating Systems"],
      color: "from-yellow-500 to-orange-500",
    },
    {
      category: "API & Integration",
      icon: Zap,
      skills: ["REST APIs", "JSON", "HTTP Methods"],
      color: "from-violet-500 to-purple-500",
    },
  ];

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-3 mb-12">
            <Code className="text-blue-600" size={36} />
            <h2 className="text-4xl sm:text-5xl font-bold text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Technical Skills
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {skillCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 group border border-gray-100"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`p-2 rounded-lg bg-gradient-to-br ${category.color} shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="text-white" size={24} />
                    </div>
                    <h3 className="text-lg font-bold text-gray-800">
                      {category.category}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, idx) => (
                      <motion.span
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.3, delay: index * 0.1 + idx * 0.05 }}
                        className="px-3 py-1 bg-white text-gray-700 rounded-full text-sm font-medium shadow-sm hover:shadow-md transition-shadow duration-200"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
