import { motion } from 'framer-motion'
import { portfolioData } from '@/data/portfolioData'

const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/5 bg-black/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gray-500 font-mono text-sm"
          >
            Built by {portfolioData.name} © 2026
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="flex items-center space-x-6 text-gray-500 text-sm"
          >
            <a href="#about" className="hover:text-[#00f5ff] transition-colors">About</a>
            <a href="#projects" className="hover:text-[#00f5ff] transition-colors">Projects</a>
            <a href="#contact" className="hover:text-[#00f5ff] transition-colors">Contact</a>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

