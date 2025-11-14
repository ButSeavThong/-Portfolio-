'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  const projects = [
  {
    id: 1,
    title: 'DocuHub',
    description:
      'A university academic publishing platform where students and professors can publish, discover, and showcase research papers and technical documents with role-based access control, search, and modern UI.',
    technologies: ['Next.js', 'Spring Boot', 'TypeScript', 'PostgreSQL', 'Docker',"MinIO","Keycloak"],
    github: 'https://github.com/ButSeavThong/docuhub-frontend.git', // change if needed
    demo: 'https://www.docuhub.me/',
  },
  {
    id: 2,
    title: 'NorkorBlog',
    description:
      'A modern blogging platform featuring category-based articles, responsive UI, dynamic markdown rendering, and SEO optimization for better reading experience.',
    technologies: ['React.js', 'TailwindCSS', 'JavaScript', 'Vercel'],
    github: 'https://github.com/ButSeavThong/NORKORBLOG.git', // change if needed
    demo: 'https://norkorblog.vercel.app/',
  },
  {
    id: 3,
    title: 'Portfolio Website',
    description:
      'A fully animated, interactive one-page portfolio with dark/light mode, smooth transitions, modern hero section, and Framer Motion animations to showcase skills and projects.',
    technologies: ['Next.js', 'TailwindCSS', 'TypeScript', 'Framer Motion'],
    github: 'https://github.com/thongfazon/portfolio', // add your real repo later
    demo: '#', // add demo once deployed
  },
];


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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="projects" className="relative py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-4xl md:text-5xl font-bold mb-12 text-center text-balance"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Featured <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Projects</span>
        </motion.h2>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              className="group relative rounded-lg overflow-hidden border border-cyan-400/20 bg-gradient-to-br from-cyan-400/5 to-blue-500/5 backdrop-blur-md p-6 hover:border-cyan-400/50 transition-all duration-300"
              variants={itemVariants}
              whileHover={{
                y: -5,
                boxShadow: '0 20px 40px rgba(34, 211, 238, 0.1)',
              }}
            >
              {/* Glow Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 to-blue-500/10" />
              </div>

              <div className="relative z-10 space-y-4">
                <h3 className="text-xl font-bold group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>

                <p className="text-sm text-foreground/60 line-clamp-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 pt-4 border-t border-cyan-400/10">
                  <motion.a
                    href={project.github}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-cyan-400/10 text-foreground/70 hover:text-cyan-400 transition-all text-sm"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Github className="w-4 h-4" />
                    Code
                  </motion.a>
                  <motion.a
                    href={project.demo}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-blue-400/10 text-foreground/70 hover:text-blue-400 transition-all text-sm"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ExternalLink className="w-4 h-4" />
                    Demo
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
