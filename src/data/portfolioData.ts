export interface Project {
  name: string;
  description: string;
  tech: string[];
  github?: string;
  date: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export const portfolioData = {
  name: 'Aswin Vishal A',
  role: 'Software Developer | Web & Mobile',
  email: 'aswinvishal402@gmail.com',
  phone: '9384514564',
  github: 'https://github.com/aswin402',
  linkedin: 'https://linkedin.com/in/aswin-vishal',
  portfolio: 'https://my-protfolio-beryl-psi.vercel.app/',
  education: {
    degree: 'B.E. Electronics & Communication Engineering',
    university: 'Sathyabama University',
    years: '2022–2026',
    cgpa: 7.09,
  },
  bio: 'Building modern web and mobile apps with React, Next.js, Flutter, and FastAPI.',
  typewriterTitles: [
    'Full Stack Developer',
    'Flutter Developer', 
    'React & Next.js Developer',
    'API Builder'
  ],
  projects: [
    {
      name: 'Secu – Security App',
      description: 'Mobile app to locate lost device via registered phone number. Offline-capable architecture.',
      tech: ['Flutter', 'Dart', 'Riverpod'],
      date: 'July 2025 – Present',
    },
    {
      name: 'Art Gallery – Full Stack CRUD Web App',
      description: 'Admin + frontend platform for managing artworks. Next.js frontend + Hono backend API with Bun runtime. Prisma ORM + PostgreSQL. Full TypeScript support.',
      tech: ['Next.js', 'Bun', 'Hono', 'PostgreSQL', 'Prisma', 'TypeScript'],
      github: 'https://github.com/aswin402',
      date: 'Jan 2026 – Feb 2026',
    }
  ] as Project[],
  skills: [
    {
      title: 'Frontend',
      skills: ['HTML', 'CSS', 'SCSS', 'JavaScript', 'TypeScript', 'React.js', 'Next.js', 'Tailwind CSS', 'Bootstrap', 'shadcn/ui']
    },
    {
      title: 'Backend',
      skills: ['Node.js', 'Express.js', 'Bun', 'Hono', 'FastAPI']
    },
    {
      title: 'Mobile',
      skills: ['Dart', 'Flutter', 'Riverpod', 'Flutter Hooks']
    },
    {
      title: 'Database',
      skills: ['MySQL', 'MongoDB', 'PostgreSQL', 'SQLAlchemy', 'Prisma']
    },
    {
      title: 'Languages',
      skills: ['Java', 'C', 'C++', 'Python']
    },
    {
      title: 'Tools',
      skills: ['Figma', 'Lunacy', 'Git & GitHub']
    }
  ] as SkillCategory[],
} as const;

