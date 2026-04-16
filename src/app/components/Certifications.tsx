import { motion } from "motion/react";
import { useInView } from "../hooks/useInView";
import { Award, Trophy, Medal } from "lucide-react";

export function Certifications() {
  const { ref, isInView } = useInView();

  const certifications = [
    {
      title: "Core Java",
      issuer: "Infosys Springboard",
      icon: Award,
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Emerging Technologies",
      issuer: "Code Unnati Program",
      icon: Trophy,
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "iAccelerate Women's Hackathon",
      issuer: "Infosys Springboard",
      icon: Medal,
      color: "from-pink-500 to-rose-500",
    },
  ];

  return (
    <section id="certifications" className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-3 mb-12">
            <Award className="text-purple-600" size={36} />
            <h2 className="text-4xl sm:text-5xl font-bold text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Certifications & Achievements
            </h2>
          </div>

          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            {certifications.map((cert, index) => {
              const Icon = cert.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className={`h-2 bg-gradient-to-r ${cert.color}`} />
                  <div className="p-6 text-center">
                    <div className="flex justify-center mb-4">
                      <div
                        className={`p-4 rounded-full bg-gradient-to-br ${cert.color} shadow-lg`}
                      >
                        <Icon className="text-white" size={32} />
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-gray-800 mb-2">
                      {cert.title}
                    </h3>
                    <p className="text-purple-600 font-medium text-sm">{cert.issuer}</p>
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
