import { motion } from "motion/react";
import { useInView } from "../hooks/useInView";
import { Code2, ExternalLink, Shield, ShoppingCart, Users, Camera } from "lucide-react";

export function Projects() {
  const { ref, isInView } = useInView();

  const projects = [
    {
      title: "E-Commerce Backend System",
      icon: ShoppingCart,
      description:
        "Designed and developed a secure RESTful e-commerce backend system with JWT authentication, role-based authorization, cart management, and order lifecycle handling.",
      technologies: ["Spring Boot", "Spring Security", "MySQL", "JWT", "Hibernate"],
      highlights: [
        "Implemented REST APIs for user authentication, product catalog, cart operations, and order processing",
        "Built complete order lifecycle system (place, update status, cancel)",
        "Designed relational database schema with entity relationships",
        "Applied role-based access control to secure APIs for admin and user roles",
        "Follows layered architecture with Controller, Service, and Repository layers",
      ],
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Employee Management System",
      icon: Users,
      description:
        "Developed a full-stack web application to manage employee records with MVC architecture ensuring modular, maintainable, and scalable code structure.",
      technologies: [
        "Spring Boot",
        "Hibernate",
        "MySQL",
        "Thymeleaf",
        "HTML/CSS",
        "JavaScript",
      ],
      highlights: [
        "Applied MVC architecture for modular and maintainable code",
        "Designed and implemented RESTful APIs for efficient client-server communication",
        "Integrated Hibernate ORM with MySQL for database operations",
        "Built dynamic frontend pages with seamless backend interaction",
      ],
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Smart ATM Machine with Facial Recognition",
      icon: Camera,
      description:
        "Engineered a secure ATM authentication system using facial recognition, reducing reliance on PINs with CSV database and real-time video streaming.",
      technologies: [
        "Python",
        "Tkinter",
        "OpenCV",
        "scikit-learn",
        "pandas",
        "NumPy",
      ],
      highlights: [
        "Built facial recognition authentication system reducing PIN dependency",
        "Implemented CSV database using pandas with transaction validation",
        "Real-time video streaming and face detection",
        "Used OpenCV for face recognition and scikit-learn for ML models",
        "GUI built with Tkinter for user interaction",
      ],
      color: "from-pink-500 to-rose-500",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-3 mb-12">
            <Code2 className="text-purple-600" size={36} />
            <h2 className="text-4xl sm:text-5xl font-bold text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Projects
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {projects.map((project, index) => {
              const Icon = project.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group border border-gray-100"
                >
                  <div className={`h-2 bg-gradient-to-r ${project.color}`} />
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className={`p-3 rounded-xl bg-gradient-to-br ${project.color} shadow-lg`}
                      >
                        <Icon className="text-white" size={24} />
                      </div>
                      <h3 className="text-xl font-bold text-gray-800 flex-1">
                        {project.title}
                      </h3>
                    </div>

                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-700 mb-2">
                        Key Features:
                      </h4>
                      <ul className="space-y-1">
                        {project.highlights.slice(0, 3).map((highlight, idx) => (
                          <li
                            key={idx}
                            className="text-sm text-gray-600 flex items-start gap-2"
                          >
                            <span className="text-purple-600 mt-1">•</span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-gradient-to-r from-blue-50 to-purple-50 text-gray-700 rounded-full text-xs font-medium border border-purple-100"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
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
