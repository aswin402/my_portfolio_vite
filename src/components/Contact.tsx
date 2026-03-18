import { motion } from 'framer-motion'
import { Mail, Phone, Github, Linkedin, MessageSquare, Send } from 'lucide-react'
import { Button } from './ui/button'
import { portfolioData } from '@/data/portfolioData'

const Contact = () => {
  const links = [
    {
      icon: Mail,
      label: 'Email',
      value: portfolioData.email,
      href: `mailto:${portfolioData.email}`,
      color: '#ef4444'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'Professional Profile',
      href: portfolioData.linkedin,
      color: '#0077b5'
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'View Source Code',
      href: portfolioData.github,
      color: '#ffffff'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: portfolioData.phone,
      href: `tel:${portfolioData.phone.replace(/\s/g, '')}`,
      color: '#22c55e'
    }
  ]

  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00f5ff]/5 blur-[120px] rounded-full -z-10" />

      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#00f5ff]/10 border border-[#00f5ff]/20 text-[#00f5ff] text-sm font-medium mb-6">
              <MessageSquare className="w-4 h-4" />
              <span>Get in touch</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6 bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent">
              Let&apos;s Build Something <span className="text-[#00f5ff]">Great Together</span>
            </h2>
            <p className="text-gray-400 text-lg font-light">
              Available for freelance opportunities and full-time roles. My inbox is always open.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-6">
            {links.map((link, index) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group glass p-6 rounded-3xl border-white/5 hover:border-[#00f5ff]/30 transition-all duration-300 flex items-center space-x-5"
              >
                <div className="w-14 h-14 bg-white/5 group-hover:bg-[#00f5ff]/10 rounded-2xl flex items-center justify-center transition-colors">
                  <link.icon className="w-6 h-6 text-gray-400 group-hover:text-[#00f5ff] transition-colors" />
                </div>
                <div>
                  <h4 className="text-sm font-mono text-gray-500 uppercase tracking-wider">{link.label}</h4>
                  <p className="text-white font-medium group-hover:text-[#00f5ff] transition-colors">{link.value}</p>
                </div>
              </motion.a>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-12 glass p-10 rounded-[2.5rem] border-white/5 text-center group overflow-hidden relative"
          >
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-white mb-4">Quick Project Inquiry?</h3>
              <p className="text-gray-400 mb-8 font-light">
                Mention "Aswin Vishal Portfolio" in your message for a faster response.
              </p>
              <a href={`mailto:${portfolioData.email}`}>
                <Button size="lg" className="bg-[#00f5ff] hover:bg-[#33f7ff] text-black font-semibold rounded-full px-10 py-7 transform transition-all group-hover:scale-105 shadow-xl shadow-[#00f5ff]/20">
                  <Send className="w-5 h-5 mr-3" />
                  Send a Message
                </Button>
              </a>
            </div>
            {/* Animated background element */}
            <motion.div 
               className="absolute -bottom-20 -right-20 w-64 h-64 bg-[#00f5ff]/5 rounded-full blur-3xl"
               animate={{ scale: [1, 1.2, 1] }}
               transition={{ duration: 5, repeat: Infinity }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact

