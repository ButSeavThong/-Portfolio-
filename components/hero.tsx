'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import FloatingShapes from './floating-shapes';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
    >
      <FloatingShapes />

      <motion.div
        className="max-w-4xl mx-auto px-6 text-center z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Welcome Badge */}
        <motion.div
          className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-cyan-400/20 to-blue-500/20 border border-cyan-400/30 mb-8"
          whileHover={{ scale: 1.05 }}
          variants={itemVariants}
        >
          <span className="text-sm text-cyan-400">Welcome to my portfolio</span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          className="text-5xl md:text-7xl font-bold text-balance leading-tight mb-6"
          variants={itemVariants}
        >
          Hi, I'm{' '}
          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
            BUT SEAVTHONG
          </span>
        </motion.h1>

        <motion.h2
          className="text-3xl md:text-4xl font-bold text-foreground/80 mb-8"
          variants={itemVariants}
        >
          Full-Stack Developer
        </motion.h2>

        {/* Description */}
        <motion.p
          className="text-xl text-foreground/70 text-balance leading-relaxed max-w-3xl mx-auto mb-12"
          variants={itemVariants}
        >
          I craft beautiful, performant web applications using modern technologies.
          Passionate about creating seamless user experiences and robust backend systems.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          variants={itemVariants}
        >
          <motion.button
            className="px-8 py-4 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 text-background font-semibold hover:shadow-lg hover:shadow-cyan-400/50 transition-all text-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View Projects
          </motion.button>
          <motion.button
            className="px-8 py-4 rounded-lg border border-cyan-400/50 text-foreground hover:bg-cyan-400/10 transition-all text-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Contact Me <ArrowRight className="inline ml-2 w-4 h-4" />
          </motion.button>
        </motion.div>

        {/* Additional Floating Elements for Visual Interest */}
        <motion.div
          className="absolute -bottom-20 -left-20 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl"
          animate={{
            y: [0, 30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 6, repeat: Infinity }}
        />
        <motion.div
          className="absolute -top-20 -right-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"
          animate={{
            y: [0, -30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 6, repeat: Infinity, delay: 2 }}
        />
      </motion.div>
    </section>
  );
};

export default Hero;