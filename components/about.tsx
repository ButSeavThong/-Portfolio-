"use client";

import { motion } from "framer-motion";
import { Code, Heart, Rocket, TrendingUp } from "lucide-react";
import Image from "next/image";

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="about" className="relative py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-4xl md:text-5xl font-bold mb-16 text-center text-balance"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          About{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Me
          </span>
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Image Section */}
          <motion.div
            className="relative order-2 lg:order-1"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="absolute -inset-4 bg-gradient-to-r from-cyan-400/20 to-blue-500/20 rounded-2xl blur-xl"
              animate={{
                scale: [1, 1.02, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{ duration: 4, repeat: Infinity }}
            />

            <motion.div
              className="relative rounded-2xl overflow-hidden border border-cyan-400/30 bg-gradient-to-br from-cyan-400/10 to-blue-500/10 backdrop-blur-md"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <Image
                src="/professional-developer-headshot.jpg"
                alt="Thong - Full Stack Developer"
                className="w-full h-auto object-cover"
                width={50}
                height={50}
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-transparent" />
            </motion.div>

            {/* Floating elements */}
            <motion.div
              className="absolute -bottom-6 -left-6 w-24 h-24 bg-cyan-500/20 rounded-full blur-2xl"
              animate={{
                y: [0, 15, 0],
              }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <motion.div
              className="absolute -top-6 -right-6 w-20 h-20 bg-blue-500/20 rounded-full blur-2xl"
              animate={{
                y: [0, -15, 0],
              }}
              transition={{ duration: 4, repeat: Infinity, delay: 2 }}
            />
          </motion.div>

          {/* Content Section */}
          <motion.div
            className="space-y-12 order-1 lg:order-2"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* My Passion Section */}
            <motion.div className="space-y-4" variants={itemVariants}>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-cyan-400/20 border border-cyan-400/30">
                  <Heart className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  My Passion
                </h3>
              </div>
              <p className="text-lg text-foreground/70 leading-relaxed text-balance">
                I&apos;m driven by the endless possibilities of technology to
                transform ideas into reality. From crafting seamless user
                experiences to architecting robust backend systems, I find joy
                in every aspect of software development. My goal is to create
                solutions that not only work flawlessly but also make a
                meaningful impact on people&apos;s lives.
              </p>
            </motion.div>

            {/* What I Do Section */}
            <motion.div className="space-y-4" variants={itemVariants}>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-blue-400/20 border border-blue-400/30">
                  <Rocket className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                  What I Do
                </h3>
              </div>

              <div className="space-y-3">
                {[
                  "Full-stack web development with modern frameworks",
                  "Building scalable and maintainable applications",
                  "Exploring AI/ML integration in web applications",
                  "Continuous learning and staying updated with tech trends",
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start gap-3 p-3 rounded-lg bg-gradient-to-r from-cyan-400/5 to-blue-500/5 border border-cyan-400/10 hover:border-cyan-400/30 transition-all"
                    whileHover={{ x: 5 }}
                  >
                    <Code className="w-4 h-4 text-cyan-400 mt-1 flex-shrink-0" />
                    <span className="text-foreground/80">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Stats Section */}
            <motion.div
              className="grid grid-cols-3 gap-4 pt-6"
              variants={containerVariants}
            >
              {[
                { label: "Projects", value: "2+", icon: TrendingUp },
                { label: "Years", value: "4+", icon: Heart },
                { label: "Technologies", value: "10+", icon: Code },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="p-4 rounded-lg bg-gradient-to-br from-cyan-400/10 to-blue-500/10 border border-cyan-400/20 backdrop-blur-md text-center"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, borderColor: "rgb(34, 211, 238)" }}
                >
                  <stat.icon className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-cyan-400">
                    {stat.value}
                  </div>
                  <div className="text-sm text-foreground/60 mt-1">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
