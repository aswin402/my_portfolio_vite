import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Button } from './ui/button'
import { ArrowDown, FileText } from 'lucide-react'
import { portfolioData } from '@/data/portfolioData'

const Hero = () => {
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [cursorVisible, setCursorVisible] = useState(true)

  const titles = portfolioData.typewriterTitles

 useEffect(() => {
  let i = displayText.length  // start from current length, not 0
  let isDeleting = false
  let timeoutId: ReturnType<typeof setTimeout>

  const type = () => {
    const currentLabel = titles[currentTitleIndex]

    if (!isDeleting) {
      setDisplayText(currentLabel.substring(0, i + 1))
      i++
      if (i === currentLabel.length) {
        isDeleting = true
        timeoutId = setTimeout(type, 2000) // pause before deleting
        return
      }
    } else {
      setDisplayText(currentLabel.substring(0, i - 1))
      i--
      if (i === 0) {
        setCurrentTitleIndex((prev) => (prev + 1) % titles.length)
        return // stop — next index change will restart effect
      }
    }

    const typingSpeed = isDeleting ? 60 : 120
    timeoutId = setTimeout(type, typingSpeed)
  }

  timeoutId = setTimeout(type, 150)

  return () => clearTimeout(timeoutId) // clean up on every re-render
}, [currentTitleIndex]) // only titles, not displayText

  useEffect(() => {
    const interval = setInterval(() => {
      setCursorVisible((v) => !v)
    }, 500)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Dynamic Background Mesh */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] rounded-full opacity-20 blur-[120px]"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          style={{ background: 'radial-gradient(circle, #00f5ff 0%, transparent 70%)' }}
        />
        <motion.div 
          className="absolute top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full opacity-10 blur-[150px]"
          animate={{
            x: [0, -40, 0],
            y: [0, 60, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          style={{ background: 'radial-gradient(circle, #3b82f6 0%, transparent 70%)' }}
        />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
        >
          <h1 className="text-6xl md:text-8xl font-bold font-heading mb-6 tracking-tight">
            Hi, I&apos;m <span className="text-[#00f5ff] drop-shadow-[0_0_15px_rgba(0,245,255,0.3)]">Aswin Vishal</span>
          </h1>

          <div className="text-2xl md:text-4xl font-mono text-gray-300 mb-8 min-h-[1.5em] flex justify-center items-center">
            <span className="opacity-70">
              {['a', 'e', 'i', 'o', 'u'].includes(titles[currentTitleIndex].toLowerCase()[0]) ? 'An' : 'A'}{' '}
            </span>
            <span className="text-[#00f5ff] ml-3 font-semibold relative">
              {displayText}
              <span className={`inline-block w-[3px] h-[1em] ml-1 bg-[#00f5ff] align-middle ${cursorVisible ? 'opacity-100' : 'opacity-0'}`} />
            </span>
          </div>

          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed mb-12 font-sans font-light">
            {portfolioData.bio}
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a href="#projects">
              <Button size="lg" className="group bg-[#00f5ff] hover:bg-[#33f7ff] text-black font-semibold text-lg px-10 py-7 rounded-full transition-all duration-300 transform hover:scale-105 shadow-[0_0_20px_rgba(0,245,255,0.3)]">
                View Projects
                <ArrowDown className="ml-2 w-5 h-5 group-hover:translate-y-1 transition-transform" />
              </Button>
            </a>
            <Button variant="outline" size="lg" className="border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/10 text-white font-medium text-lg px-10 py-7 rounded-full glass transition-all duration-300">
              <FileText className="mr-2 w-5 h-5" />
              Download Resume
            </Button>
          </div>
        </motion.div>

        {/* Floating Code Symbols */}
        <div className="absolute inset-0 z-[-1] pointer-events-none overflow-hidden">
          {[...Array(10)].map((_, i) => (
            <motion.span
              key={i}
              className="absolute text-white/5 font-mono text-xl"
              initial={{ 
                x: Math.random() * 100 + '%', 
                y: Math.random() * 100 + '%',
                opacity: 0 
              }}
              animate={{ 
                y: [null, '-20%', '120%'],
                opacity: [0, 0.5, 0]
              }}
              transition={{ 
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                delay: Math.random() * 10,
                ease: "linear"
              }}
            >
              {['{ }', '< />', '[ ]', '=>', 'import', 'const', ';'][i % 7]}
            </motion.span>
          ))}
        </div>
      </div>
      
      {/* Background radial overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#0a0a0f_90%)]" />
    </section>
  )
}

export default Hero

