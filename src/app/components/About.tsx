import { motion } from "motion/react";
import { useInView } from "../hooks/useInView";
import { Target, Sparkles } from "lucide-react";

export function About() {
  const { ref, isInView } = useInView();

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="flex items-center justify-center gap-3 mb-8">
            <Sparkles className="text-purple-600" size={32} />
            <h2 className="text-4xl sm:text-5xl font-bold text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              About Me
            </h2>
          </div>

          <motion.div
            className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 shadow-lg"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl">
                  <Target className="text-white" size={28} />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  Career Objective
                </h3>
                <p className="text-gray-700 leading-relaxed text-lg">
                  Motivated Computer Science graduate seeking an entry-level Software
                  Engineer role and eager to apply strong fundamentals in web
                  development, programming, and cloud technologies. Passionate about
                  building scalable applications, learning enterprise-level development
                  practices, and contributing effectively across the software
                  development lifecycle in a fast-paced environment.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
