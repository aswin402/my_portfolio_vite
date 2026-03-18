import { motion } from 'framer-motion'
import { Github, ExternalLink, Folder } from 'lucide-react'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { portfolioData, type Project } from '@/data/portfolioData'

const Projects = () => {
  return (
    <section id="projects" className="py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent">
            Featured Works
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto font-light text-lg">
            A selection of my recent projects, ranging from mobile applications to complex web ecosystems.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
          {portfolioData.projects.map((project: Project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group relative"
            >
              <div className="glass p-8 rounded-[2.5rem] border-white/5 hover:border-[#00f5ff]/30 transition-all duration-500 flex flex-col h-full overflow-hidden shadow-2xl">
                {/* Background Glow */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#00f5ff]/5 blur-3xl group-hover:bg-[#00f5ff]/10 transition-colors" />
                
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-[#00f5ff] group-hover:scale-110 transition-transform duration-500">
                    <Folder className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-mono text-gray-500 tracking-widest uppercase">{project.date}</span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#00f5ff] transition-colors font-heading">
                  {project.name}
                </h3>
                
                <p className="text-gray-400 leading-relaxed mb-8 flex-grow font-light">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-10">
                  {project.tech.map((tech) => (
                    <Badge 
                      key={tech} 
                      className="px-3 py-1 bg-white/5 hover:bg-[#00f5ff]/10 text-[#00f5ff] border-none rounded-full text-[10px] font-mono font-medium"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex items-center gap-4 mt-auto">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex-1">
                      <Button variant="outline" className="w-full border-white/10 bg-white/5 hover:bg-white/10 rounded-2xl py-6 transition-all group-hover:border-[#00f5ff]/30">
                        <Github className="w-4 h-4 mr-2" />
                        Source
                      </Button>
                    </a>
                  )}
                  <Button className="flex-1 bg-white hover:bg-white/90 text-black font-semibold rounded-2xl py-6 transition-transform hover:scale-[1.02]">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Demo
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects

