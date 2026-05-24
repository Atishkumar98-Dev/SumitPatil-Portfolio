import { motion } from "motion/react";
import { Link } from "react-router";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import profileImage from "../../imports/1112.png";

export function Home() {
  return (
    <div className="min-h-screen pt-16 flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-full max-w-lg mx-auto">
              {/* Gradient Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-red-400/10 rounded-2xl blur-3xl" />

              {/* Image Container */}
              <div className="relative rounded-2xl overflow-hidden border border-red-900/50 shadow-2xl">
                <img
                  src={profileImage}
                  alt="Sumit Patil"
                  className="w-full h-auto object-cover"
                />
              </div>

              {/* Floating Elements */}
              <motion.div
                animate={{
                  y: [0, -20, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -top-4 -right-4 w-20 h-20 bg-red-600/10 backdrop-blur-sm rounded-full border border-red-600/20"
              />
              <motion.div
                animate={{
                  y: [0, 20, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-6 -left-6 w-32 h-32 bg-red-400/10 backdrop-blur-sm rounded-full border border-red-400/20"
              />
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-6xl lg:text-7xl text-white"
            >
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
                Sumit
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl text-slate-300"
            >
             I'm an Architect Turned Into a Visual Designer
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-lg text-slate-400 leading-relaxed"
            >
              With a foundation in architecture, I mastered the art of design and evolved into a multidisciplinary creative. I specialize in visual storytelling blending video editing, graphic design, and brand strategy to craft identities that connect and convert. From scroll stopping content to full-scale brand builds, I turn ideas into impactful visuals.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
            >
              <div className="rounded-3xl bg-red-900/70 border border-slate-800/60 p-5 text-center">
                <p className="text-3xl font-semibold text-white">7+</p>
                <p className="text-sm text-slate-400 mt-2">Years of experience</p>
              </div>
              <div className="rounded-3xl bg-red-900/70 border border-slate-800/60 p-5 text-center">
                <p className="text-3xl font-semibold text-white">3</p>
                <p className="text-sm text-slate-400 mt-2">Branding</p>
              </div>
              <div className="rounded-3xl bg-red-900/70 border border-slate-800/60 p-5 text-center">
                <p className="text-3xl font-semibold text-white">20+</p>
                <p className="text-sm text-slate-400 mt-2">Clients</p>
              </div>
              <div className="rounded-3xl bg-red-900/70 border border-slate-800/60 p-5 text-center">
                <p className="text-3xl font-semibold text-white">40+</p>
                <p className="text-sm text-slate-400 mt-2">Project Completed</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors group"
              >
                View My Work
                <ArrowRight
                  size={20}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 border border-red-800 hover:border-red-600 text-slate-300 hover:text-white rounded-lg transition-colors"
              >
                Get in Touch
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="flex gap-4 pt-4"
            >
              <a
                href="mailto:atish98.dev@gmail.com"
                className="text-slate-400 hover:text-red-500 transition-colors"
              >
                <Mail size={24} />
              </a>
              <a
                href="https://github.com/atish98"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-red-500 transition-colors"
              >
                <Github size={24} />
              </a>
              <a
                href="https://linkedin.com/in/atish-kumar"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-red-500 transition-colors"
              >
                <Linkedin size={24} />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}