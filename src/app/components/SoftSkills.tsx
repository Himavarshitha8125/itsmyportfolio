import { motion } from "motion/react";
import { useInView } from "../hooks/useInView";
import {
  Brain,
  Zap,
  MessageSquare,
  Eye,
  Target,
  TrendingUp,
  Clock,
  Users,
} from "lucide-react";

export function SoftSkills() {
  const { ref, isInView } = useInView();

  const softSkills = [
    {
      skill: "Problem Solving",
      description: "Strong analytical skills with logical thinking approach",
      icon: Brain,
      color: "from-blue-500 to-cyan-500",
    },
    {
      skill: "Quick Learner",
      description: "Ability to quickly adapt to new technologies and tools",
      icon: Zap,
      color: "from-purple-500 to-pink-500",
    },
    {
      skill: "Communication",
      description: "Good communication skills with teamwork ability",
      icon: MessageSquare,
      color: "from-pink-500 to-rose-500",
    },
    {
      skill: "Attention to Detail",
      description: "Meticulous while coding, debugging, and testing",
      icon: Eye,
      color: "from-cyan-500 to-blue-500",
    },
    {
      skill: "Proactive Mindset",
      description: "Willingness to take ownership of tasks",
      icon: Target,
      color: "from-indigo-500 to-purple-500",
    },
    {
      skill: "Continuous Improvement",
      description: "Handle feedback and improve performance",
      icon: TrendingUp,
      color: "from-orange-500 to-red-500",
    },
    {
      skill: "Time Management",
      description: "Meet deadlines in dynamic environments",
      icon: Clock,
      color: "from-green-500 to-teal-500",
    },
    {
      skill: "Team Collaboration",
      description: "Work effectively in team environments",
      icon: Users,
      color: "from-violet-500 to-purple-500",
    },
  ];

  return (
    <section id="soft-skills" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-3 mb-12">
            <Users className="text-blue-600" size={36} />
            <h2 className="text-4xl sm:text-5xl font-bold text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Soft Skills
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {softSkills.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-gradient-to-br from-gray-50 to-purple-50 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 group"
                  whileHover={{ y: -5 }}
                >
                  <div className="flex flex-col items-center text-center">
                    <div
                      className={`p-4 rounded-full bg-gradient-to-br ${item.color} shadow-lg mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="text-white" size={28} />
                    </div>
                    <h3 className="text-lg font-bold text-gray-800 mb-2">
                      {item.skill}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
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
