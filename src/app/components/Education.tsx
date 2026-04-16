import { motion } from "motion/react";
import { useInView } from "../hooks/useInView";
import { GraduationCap, Award } from "lucide-react";

export function Education() {
  const { ref, isInView } = useInView();

  const education = [
    {
      degree: "Bachelor of Technology in Computer Science and Engineering",
      institution: "JNTUH University College Of Engineering Manthani, Peddapalli",
      period: "2021 - 2025",
      grade: "CGPA: 7.74",
      color: "from-blue-500 to-cyan-500",
    },
    {
      degree: "Intermediate (MPC)",
      institution: "SR Junior College For Girls, Karimnagar",
      period: "2019 - 2021",
      grade: "Percentage: 97.2%",
      color: "from-purple-500 to-pink-500",
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institution: "Jyothi High School, Jagtial",
      period: "2018 - 2019",
      grade: "CGPA: 10",
      color: "from-pink-500 to-rose-500",
    },
  ];

  return (
    <section id="education" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-3 mb-12">
            <GraduationCap className="text-blue-600" size={36} />
            <h2 className="text-4xl sm:text-5xl font-bold text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Education
            </h2>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
              >
                <div className="flex">
                  <div
                    className={`w-2 bg-gradient-to-b ${edu.color} group-hover:w-4 transition-all duration-300`}
                  />
                  <div className="flex-1 p-6">
                    <div className="flex items-start justify-between flex-wrap gap-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-800 mb-2">
                          {edu.degree}
                        </h3>
                        <p className="text-gray-600 mb-2">{edu.institution}</p>
                        <p className="text-gray-500 text-sm">{edu.period}</p>
                      </div>
                      <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full">
                        <Award className="text-purple-600" size={20} />
                        <span className="font-bold text-gray-800">{edu.grade}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
