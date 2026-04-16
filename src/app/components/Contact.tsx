import { motion } from "motion/react";
import { useInView } from "../hooks/useInView";
import { Mail, Phone, Linkedin, Github, MapPin } from "lucide-react";

export function Contact() {
  const { ref, isInView } = useInView();

  const contactInfo = [
    {
      icon: Phone,
      label: "Phone",
      value: "+91 8125716627",
      href: "tel:+918125716627",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Mail,
      label: "Email",
      value: "himavarshithamutapelli15@gmail.com",
      href: "mailto:himavarshithamutapelli15@gmail.com",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "himavarshitha-mutapelli",
      href: "https://www.linkedin.com/in/himavarshitha-mutapelli",
      color: "from-pink-500 to-rose-500",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "Himavarshitha8125",
      href: "https://github.com/Himavarshitha8125",
      color: "from-cyan-500 to-blue-500",
    },
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <motion.div
          className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full mix-blend-overlay filter blur-xl"
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-72 h-72 bg-white rounded-full mix-blend-overlay filter blur-xl"
          animate={{
            x: [0, -100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Let's Connect
            </h2>
            <p className="text-lg text-white/90 max-w-2xl mx-auto">
              I'm always open to discussing new opportunities, collaborations, or just
              having a conversation about technology!
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6">
            {contactInfo.map((contact, index) => {
              const Icon = contact.icon;
              return (
                <motion.a
                  key={index}
                  href={contact.href}
                  target={contact.href.startsWith("http") ? "_blank" : undefined}
                  rel={contact.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 group border border-white/20"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`p-3 rounded-xl bg-gradient-to-br ${contact.color} shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="text-white" size={24} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white/70 mb-1">{contact.label}</p>
                      <p className="text-white font-medium truncate">{contact.value}</p>
                    </div>
                  </div>
                </motion.a>
              );
            })}
          </div>

          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <p className="text-white/90 text-sm">
              © 2025 Himavarshitha Mutapelli. All rights reserved.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
