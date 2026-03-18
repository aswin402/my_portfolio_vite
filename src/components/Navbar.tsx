import { motion, useScroll, useTransform } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Home, User, Code, Folder, Mail } from 'lucide-react'

const sections = [
  { id: 'hero', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: User },
  { id: 'skills', label: 'Skills', icon: Code },
  { id: 'projects', label: 'Projects', icon: Folder },
  { id: 'contact', label: 'Contact', icon: Mail },
]

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('hero')
  const [hoveredSection, setHoveredSection] = useState<string | null>(null)
  const { scrollY } = useScroll()

  // Navbar bg opacity increases on scroll
  const navBg = useTransform(scrollY, [0, 80], ['rgba(10,10,15,0)', 'rgba(10,10,15,0.85)'])
  const navBorder = useTransform(scrollY, [0, 80], ['rgba(255,255,255,0)', 'rgba(255,255,255,0.08)'])

  // Active section tracker via IntersectionObserver
  useEffect(() => {
    const observers: IntersectionObserver[] = []

    sections.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (!el) return

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id)
        },
        { threshold: 0.4 }
      )

      observer.observe(el)
      observers.push(observer)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
    >
      {/* Blurred background that fades in on scroll */}
      <motion.div
        className="absolute inset-0 backdrop-blur-md border-b"
        style={{
          backgroundColor: navBg,
          borderColor: navBorder,
        }}
      />

      <div className="container mx-auto flex items-center justify-between relative z-10">
        
        {/* Logo */}
        <motion.button
          onClick={() => scrollTo('hero')}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="relative group cursor-pointer"
        >
          <span className="text-xl font-bold font-heading tracking-tight">
            <span className="text-white">aswin</span>
            <span className="text-[#00f5ff]">.</span>
            <span className="text-white/50">dev</span>
          </span>
          {/* underline glow on hover */}
          <span className="absolute -bottom-0.5 left-0 w-0 h-[1px] bg-[#00f5ff] group-hover:w-full transition-all duration-300 shadow-[0_0_6px_#00f5ff]" />
        </motion.button>

        {/* Nav pill */}
        <nav className="flex items-center gap-1 bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl rounded-full px-2 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
          {sections.map((section, i) => {
            const isActive = activeSection === section.id
            const isHovered = hoveredSection === section.id
            const Icon = section.icon

            return (
              <motion.button
                key={section.id}
                onClick={() => scrollTo(section.id)}
                onHoverStart={() => setHoveredSection(section.id)}
                onHoverEnd={() => setHoveredSection(null)}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
                className="relative flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium cursor-pointer transition-colors duration-200"
                style={{
                  color: isActive ? '#00f5ff' : isHovered ? '#ffffff' : 'rgba(255,255,255,0.5)',
                }}
              >
                {/* Active / hover background pill */}
                {(isActive || isHovered) && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: isActive
                        ? 'rgba(0,245,255,0.12)'
                        : 'rgba(255,255,255,0.06)',
                      boxShadow: isActive ? '0 0 16px rgba(0,245,255,0.15)' : 'none',
                      border: isActive
                        ? '1px solid rgba(0,245,255,0.2)'
                        : '1px solid rgba(255,255,255,0.06)',
                    }}
                    initial={false}
                    transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                  />
                )}

                <Icon
                  className="w-4 h-4 shrink-0 relative z-10"
                  strokeWidth={isActive ? 2.2 : 1.8}
                />
                <span className="hidden md:inline relative z-10 tracking-wide">
                  {section.label}
                </span>

                {/* Active dot indicator */}
                {isActive && (
                  <motion.span
                    layoutId="active-dot"
                    className="hidden md:block w-1 h-1 rounded-full bg-[#00f5ff] relative z-10 shadow-[0_0_6px_#00f5ff]"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                  />
                )}
              </motion.button>
            )
          })}
        </nav>

        {/* Hire me badge */}
        <motion.a
          href="#contact"
          onClick={(e) => { e.preventDefault(); scrollTo('contact') }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-black bg-[#00f5ff] hover:bg-[#33f7ff] transition-colors duration-200 shadow-[0_0_20px_rgba(0,245,255,0.3)] cursor-pointer"
        >
          <span className="w-2 h-2 rounded-full bg-black/40 animate-pulse" />
          Hire me
        </motion.a>
      </div>
    </motion.header>
  )
}

export default Navbar