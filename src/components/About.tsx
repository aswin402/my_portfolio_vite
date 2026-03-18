import { motion } from 'framer-motion'
import { GraduationCap, Sparkles } from 'lucide-react'
import { portfolioData } from '@/data/portfolioData'
import { Button } from './ui/button'

const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left - Bio Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#00f5ff]/10 border border-[#00f5ff]/20 text-[#00f5ff] text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              <span>Get to know me</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-8 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Fusing Design with <br /> <span className="text-[#00f5ff]">Engineering Excellence</span>
            </h2>
            
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed font-light">
              <p>
                {portfolioData.bio} I specialize in bridging the gap between complex backend logic 
                and intuitive, beautiful user interfaces.
              </p>
              <p>
                With a focus on performance and scalability, I build applications that not only 
                look great but also provide a seamless user experience across all platforms.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 mt-10">
              <a href="#projects">
                <Button className="bg-[#00f5ff] hover:bg-[#33f7ff] text-black font-semibold rounded-full px-8 py-6">
                  Check Projects
                </Button>
              </a>
              <a href="#contact">
                <Button variant="outline" className="border-white/10 hover:bg-white/5 rounded-full px-8 py-6 glass">
                  Let&apos;s Connect
                </Button>
              </a>
            </div>
          </motion.div>

          {/* Right - Education & Highlights */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="glass p-10 rounded-[2.5rem] border-white/10 relative z-10 overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#00f5ff]/10 blur-3xl group-hover:bg-[#00f5ff]/20 transition-colors" />
              
              <div className="flex items-center mb-8">
                <div className="w-14 h-14 bg-gradient-to-br from-[#00f5ff] to-blue-600 rounded-2xl flex items-center justify-center mr-5 shadow-lg shadow-[#00f5ff]/20">
                  <GraduationCap className="w-7 h-7 text-black" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">Education</h3>
                  <p className="text-[#00f5ff] text-sm font-mono">2022 — 2026</p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-xl font-semibold text-white mb-1">{portfolioData.education.degree}</h4>
                  <p className="text-gray-400">{portfolioData.education.university}</p>
                </div>

                <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 group-hover:border-[#00f5ff]/30 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 rounded-full bg-[#00f5ff] animate-pulse" />
                    <span className="text-gray-300 font-medium">Academic Standing</span>
                  </div>
                  <span className="text-2xl font-bold text-[#00f5ff]">{portfolioData.education.cgpa} CGPA</span>
                </div>
              </div>
            </div>

            {/* Decorative background circle */}
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-600/10 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About

