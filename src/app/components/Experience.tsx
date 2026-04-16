import { motion } from "motion/react";
import { useInView } from "../hooks/useInView";
import { Briefcase, TrendingUp, Brain } from "lucide-react";

export function Experience() {
  const { ref, isInView } = useInView();

  const experiences = [
    {
      title: "Software Development Engineer Intern",
      company: "Bluestock Fintech",
      icon: Briefcase,
      description:
        "Built an IPO web application using HTML, CSS, JavaScript, and MySQL, improving page responsiveness and load time by 30% while simplifying user navigation.",
      achievements: [
        "Improved page load time by 30%",
        "Enhanced user navigation and experience",
        "Developed full-stack IPO application",
      ],
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Foundations of AI",
      company: "Microsoft x Edunet Foundation x AICTE",
      icon: Brain,
      description:
        "Successfully completed a 4-week internship on Foundations of AI, a Microsoft initiative implemented by Edunet Foundation in collaboration with AICTE.",
      achievements: [
        "Enhanced understanding of AI foundations",
        "Gained skills in rapidly evolving AI field",
        "4-week intensive program",
      ],
      color: "from-purple-500 to-pink-500",
    },
  ];

  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-3 mb-12">
            <TrendingUp className="text-purple-600" size={36} />
            <h2 className="text-4xl sm:text-5xl font-bold text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Internships
            </h2>
          </div>

          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            {experiences.map((exp, index) => {
              const Icon = exp.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
                >
                  <div className={`h-2 bg-gradient-to-r ${exp.color}`} />
                  <div className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div
                        className={`p-3 rounded-xl bg-gradient-to-br ${exp.color} shadow-lg flex-shrink-0`}
                      >
                        <Icon className="text-white" size={24} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-800 mb-1">
                          {exp.title}
                        </h3>
                        <p className="text-purple-600 font-medium">{exp.company}</p>
                      </div>
                    </div>

                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {exp.description}
                    </p>

                    <div className="space-y-2">
                      {exp.achievements.map((achievement, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2 text-sm text-gray-600"
                        >
                          <span className="text-purple-600 mt-1">✓</span>
                          <span>{achievement}</span>
                        </div>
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
