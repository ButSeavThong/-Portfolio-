'use client';

import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-cyan-400/10 bg-background/50 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <motion.div
          className="flex flex-col md:flex-row justify-between items-center gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="text-center md:text-left">
            <motion.div
              className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
              whileHover={{ scale: 1.05 }}
            >
              BUT SEAVTHONG
            </motion.div>
            <p className="text-sm text-foreground/60 mt-2">
              Full-Stack Developer | Building amazing digital experiences
            </p>
          </div>

          <div className="text-sm text-foreground/60">
            <p>© {currentYear} Thong. All rights reserved.</p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
