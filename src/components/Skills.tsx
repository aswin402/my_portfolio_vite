import { motion } from 'framer-motion'
import { Badge } from './ui/badge'
import { portfolioData, type SkillCategory } from '@/data/portfolioData'
import { Laptop, Database, Globe, PenTool, Smartphone, Monitor } from 'lucide-react'

const icons: Record<string, React.ElementType> = {
  'Frontend': Monitor,
  'Backend': Database,
  'Mobile': Smartphone,
  'Database': Database,
  'Languages': Globe,
  'Tools': PenTool
}

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <section id="skills" className="py-32 bg-black/50">
      <div className="container mx-auto px-6">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent">
            Technical Arsenal
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto font-light">
            A comprehensive overview of the languages, frameworks, and tools I use to bring ideas to life.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {portfolioData.skills.map((category: SkillCategory, index) => {
            const Icon = icons[category.title] || Laptop
            return (
              <motion.div 
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group glass p-8 rounded-3xl border-white/5 hover:border-[#00f5ff]/30 transition-all duration-500"
              >
                <div className="flex items-center mb-6 space-x-4">
                  <div className="w-12 h-12 bg-[#00f5ff]/10 rounded-2xl flex items-center justify-center text-[#00f5ff] group-hover:scale-110 transition-transform duration-500">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-[#00f5ff] transition-colors">{category.title}</h3>
                </div>
                
                <motion.div 
                  className="flex flex-wrap gap-2"
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  {category.skills.map((skill) => (
                    <motion.div key={skill} variants={itemVariants}>
                      <Badge className="px-4 py-1.5 bg-white/5 hover:bg-[#00f5ff]/10 text-gray-300 hover:text-[#00f5ff] border-white/10 hover:border-[#00f5ff]/40 rounded-full transition-all duration-300 font-mono text-xs cursor-default">
                        {skill}
                      </Badge>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills

