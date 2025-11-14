'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Facebook, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Create mailto link with form data
    const mailtoLink = `mailto:tong24772@gmail.com?subject=${encodeURIComponent(formData.subject || `Message from ${formData.name}`)}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    // Open default email client
    window.location.href = mailtoLink;

    setSubmitted(true);
    setIsLoading(false);
    setFormData({ name: '', email: '', subject: '', message: '' });
    
    setTimeout(() => setSubmitted(false), 5000);
  };

  const socials = [
    { 
      icon: Github, 
      href: 'https://github.com/ButSeavThong', 
      label: 'GitHub',
      color: 'hover:text-gray-400'
    },
    { 
      icon: Linkedin, 
      href: 'https://www.linkedin.com/in/but-seavthong-8a113a37a/', 
      label: 'LinkedIn',
      color: 'hover:text-blue-400'
    },
    { 
      icon: Mail, 
      href: 'mailto:tong24772@gmail.com', 
      label: 'Email',
      color: 'hover:text-red-400'
    },
    { 
      icon: Facebook, 
      href: 'https://web.facebook.com/sev.thong.5', 
      label: 'Facebook',
      color: 'hover:text-blue-500'
    },
  ];

  return (
    <section id="contact" className="relative py-20 px-6">
      <div className="max-w-2xl mx-auto">
        <motion.h2
          className="text-4xl md:text-5xl font-bold mb-4 text-center text-balance"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Get in <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Touch</span>
        </motion.h2>

        <motion.p
          className="text-lg text-foreground/70 text-center mb-12"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Have a project in mind? Let&apos;s discuss how we can work together!
        </motion.p>

        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <motion.div
                whileFocus={{ scale: 1.02 }}
              >
                <label htmlFor="name" className="block text-sm font-medium text-foreground/70 mb-2">
                  Your Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-background border border-cyan-400/20 focus:border-cyan-400 focus:outline-none transition-colors text-foreground placeholder-foreground/50"
                />
              </motion.div>
              <motion.div
                whileFocus={{ scale: 1.02 }}
              >
                <label htmlFor="email" className="block text-sm font-medium text-foreground/70 mb-2">
                  Your Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-background border border-cyan-400/20 focus:border-cyan-400 focus:outline-none transition-colors text-foreground placeholder-foreground/50"
                />
              </motion.div>
            </div>

            <motion.div
              whileFocus={{ scale: 1.02 }}
            >
              <label htmlFor="subject" className="block text-sm font-medium text-foreground/70 mb-2">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="Project Collaboration"
                value={formData.subject}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-background border border-cyan-400/20 focus:border-cyan-400 focus:outline-none transition-colors text-foreground placeholder-foreground/50"
              />
            </motion.div>

            <motion.div
              whileFocus={{ scale: 1.02 }}
            >
              <label htmlFor="message" className="block text-sm font-medium text-foreground/70 mb-2">
                Your Message *
              </label>
              <textarea
                id="message"
                name="message"
                placeholder="Tell me about your project..."
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-3 rounded-lg bg-background border border-cyan-400/20 focus:border-cyan-400 focus:outline-none transition-colors text-foreground placeholder-foreground/50 resize-none"
              />
            </motion.div>

            <motion.button
              type="submit"
              disabled={isLoading}
              className="w-full px-6 py-4 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 text-background font-semibold hover:shadow-lg hover:shadow-cyan-400/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              whileHover={{ scale: isLoading ? 1 : 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-background border-t-transparent rounded-full animate-spin" />
                  Opening Email...
                </>
              ) : submitted ? (
                <>
                  <Send className="w-5 h-5" />
                  Message Ready! ✓
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Send via Email
                </>
              )}
            </motion.button>

            {submitted && !isLoading && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center text-cyan-400 text-sm"
              >
                Your email client is opening with the message pre-filled. Just hit send!
              </motion.p>
            )}
          </form>

          {/* Direct Email Info */}
          <motion.div
            className="text-center p-6 rounded-lg bg-gradient-to-br from-cyan-400/5 to-blue-500/5 border border-cyan-400/20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <p className="text-foreground/70 mb-2">Prefer to email directly?</p>
            <a
              href="mailto:tong24772@gmail.com"
              className="text-cyan-400 hover:text-cyan-300 font-semibold text-lg transition-colors"
            >
              tong24772@gmail.com
            </a>
          </motion.div>

          {/* Social Links */}
          <div className="pt-8 border-t border-cyan-400/20">
            <h3 className="text-center text-lg font-semibold text-foreground/70 mb-6">
              Or connect with me on
            </h3>
            <div className="flex justify-center gap-4">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-4 rounded-lg bg-gradient-to-br from-cyan-400/10 to-blue-500/10 border border-cyan-400/20 hover:border-cyan-400/50 text-foreground/70 transition-all ${social.color}`}
                    whileHover={{
                      scale: 1.1,
                      boxShadow: '0 0 20px rgba(34, 211, 238, 0.3)',
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon className="w-6 h-6" />
                  </motion.a>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;