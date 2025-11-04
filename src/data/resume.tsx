import { Icons } from '@/components/icons';
import { HomeIcon, NotebookIcon,  Instagram } from 'lucide-react';

export const DATA = {
  name: 'Pavanesh',
  initials: 'PG',
  url: 'https://bhavsagar.com',
  location: 'Vijaywada, India',
  locationLink: 'https://www.google.com/maps/place/Vijaywada',

  description: '🔥 React Developer | Architecting Interfaces That Move & Speak',

  summary:
    "By day, I craft rich, interactive UIs as a React & React Native Developer, building next-gen learning experiences at a fast-moving product company. My toolkit? A precise blend of Next.js, React Native, TypeScript, and just enough animation magic to make things feel right—whether it’s on the web or mobile. But that’s just the surface. Behind the scenes, I’m quietly exploring the crossroads of design, motion, and intelligence—experimenting with AI agents, deep UI systems, and building tools that don't just work, but respond. I occasionally share what I learn—when it’s ready. Until then, let’s just say I’m building something worth clicking twice (or tapping, if you're on mobile).",

  avatarUrl: '/me.jpg',
  skills: [
    // 🧠 Core Frontend
    'JavaScript',
    'TypeScript',
    'React',
    'React Native',
    'Next.js',
    'Redux',
    'RTK Query',
    'HTML5',
    'CSS3',
    'Tailwind CSS',
    'Figma',
    'Formik',
    'Yup',

    // 🛠️ Motion & UI Systems
    'Framer Motion',
    'GSAP',
    'Radix UI',
    'shadcn/ui',

    // 🔧 Backend & Databases
    'Node.js',
    'Express',
    'MongoDB',
    'Firebase',

    // 🌐 APIs & Integrations
    'REST APIs',
    'GraphQL',
    'Stripe API',
    'Razorpay API',

    // 🚢 DevOps & Tooling
    'Git',
    'Docker',
    'Microservices',

    // 🧑‍🎨 UI/UX Quality
    'Responsive Design',
    'Pixel Perfect UI',
    'Accessibility (a11y)',

    // 🤖 AI & Emerging Tech
    'AI Agents',
    'LangChain',
    'OpenAI API',
  ],

  navbar: [
    { href: '/', icon: HomeIcon, label: 'Home' },
    { href: '/blog', icon: NotebookIcon, label: 'Blog' },
  ],
  contact: {
    email: 'pavanesh163@gmail.com',
    tel: '+123456789',
    social: {
      GitHub: {
        name: 'GitHub',
        url: 'https://github.com/FelixFelicis555',
        icon: Icons.github,

        navbar: true,
      },

      LinkedIn: {
        name: 'LinkedIn',
        url: 'https://www.linkedin.com/in/pavanesh-g/',
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: 'X',
        url: 'https://twitter.com/felixfelicis555',
        icon: Icons.x,

        navbar: true,
      },
      Youtube: {
        name: 'Youtube',
        url: '#',
        icon: Icons.youtube,
        navbar: false,
      },
      Instagram: {
        name: 'Instagram',
        url: 'https://www.instagram.com/felix_felicis555/',
        icon: Instagram,
        navbar: true,
      },
      email: {
        name: 'Send Email',
        url: 'mailto:pavanesh163@gmail.com',
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: 'Atlassian',
      href: 'https://www.atlassian.com/',
      badges: [],
      location: 'Bangalore, Karnataka',
      title: 'SDE-1,Intern',
      logoUrl: '/',
      start: 'May 2022',
      end: 'July 2022',
      description:'',
    },
    // {
    //   company: 'UpWork',
    //   href: 'https://www.upwork.com/',
    //   badges: [],
    //   location: 'Remote',
    //   title: 'Freelance MERN Developer',
    //   logoUrl: '/upwork.svg',
    //   start: 'Aug 2024',
    //   end: 'Present',
    //   description:
    //     'Collaborated with international clients to deliver end-to-end MERN stack solutions. Worked on scalable dashboards, CMS systems, and B2B tools. Used TypeScript, GraphQL, and Docker to build and ship robust, containerized web apps. Focused on client satisfaction through rapid iteration and clean, modular code.',
    // },
    {
      company: 'Uber Technologies Inc.',
      href: 'https://www.uber.com/in/en/',
      badges: [],
      location: 'Bangalore,Karnataka',
      title: 'SDE-1,Intern',
      logoUrl: '/',
      start: 'May 2021',
      end: 'Jul 2021',
      description:''
    },
    {
      company: 'B.N.Y Mellon Technologies Pvt Ltd',
      href: 'https://www.bny.com/corporate/apac/en.html',
      badges: [],
      location: 'Pune, Maharashtra',
      title: 'Software Engineer,Intern',
      logoUrl: '',
      start: 'Jan 2021',
      end: 'Jun 2021',
      description:''
    },
    {
      company: '',
      href: '',
      badges: [],
      location: '',
      title: '',
      logoUrl: '',
      start: '',
      end: '',
      description:''
    },
  ],

  education: [
    
    {
      school: 'R.V.R & J.C College Of Engineering',
      href: 'https://rvrjcce.ac.in/',
      degree: 'Bachelor of Technology(B.Tech,C.S.E)',
      logoUrl: '/',
      start: '2018',
      end: '2022',
    },
  ],

  projects: [
    {
      title: 'Digital Marketing Webiste',
      href: 'https://cognitive-creations.vercel.app/',
      dates: 'Aug 2020 - Sep 2020',
      active: true,
      description:
        'Built a responsive digital marketing website using React, featuring smooth navigation, dynamic components, and modern UI with TailwindCSS and Daisy UI',
      technologies: [
        'React',
        'React Router',
        'Daisy UI',
        'TailwindCSS',
        'JavaScript',
        'Shadcn UI',
        'Magic UI',
        'Lazy Loading',
      ],
      links: [
        {
          type: 'Website',
          href: 'https://cognitive-creations.vercel.app/',
          icon: <Icons.globe className='size-3' />,
        },
        {
          type: 'Source',
          href: '',
          icon: <Icons.github className='size-3' />,
        },
      ],
      image: '',
      video: '',
    },
    {
      title: 'Admin Dashboard',
      href: 'https://admin-dashboard-wheat-zeta.vercel.app/',
      dates: 'Sep 2020 - Sep 2020',
      active: true,
      description:
        'Built a fully responsive admin dashboard, featuring a clean and modern user interface. The dashboard includes intuitive navigation, interactive data tables, customizable widgets, and detailed analytics displays to streamline data management and enhance user experience.',
      technologies: [
        'Typescript',
        'HTML',
        'TailwindCSS',
        'Responsive Design',
        'Data Management',
      ],
      links: [
        {
          type: 'Website',
          href: 'https://admin-dashboard-wheat-zeta.vercel.app/',
          icon: <Icons.globe className='size-3' />,
        },
        {
          type: 'Source',
          href: '',
          icon: <Icons.github className='size-3' />,
        },
      ],
      image: '',
      video: '',
    },
    {
      title: 'Workflow Builder with ReactFlow',
      href: '#',
      dates: 'Aug 2020 - Sep 2020',
      active: true,
      description:
        'Built a pipeline builder using ReactFlow, Python, and FastAPI to help users design and visualize workflows. It features dynamic text nodes with variable support, real-time DAG validation, and a polished, user-friendly interface.',
      technologies: [
        'React',
        'React Flow',
        'Python',
        'FastAPI',
        'TailwindCSS',
        'Real-Time Feedback',
        'DAG Validation',
        'Dynamic Node Interactions',
      ],
      links: [
        {
          type: 'Source',
          href: '',
          icon: <Icons.github className='size-3' />,
        },
      ],
      image: '/FastAPI.gif',
      video: '',
    },

    {
      title: 'Full-Stack E-Commerce Platform',
      href: 'https://ecommerce-xi-swart.vercel.app/',
      dates: 'April 2021 - Aug 2021',
      active: true,
      description:
        'Developed a feature-rich E-commerce platform using the MERN stack. The platform offers seamless product browsing, user authentication, secure payment integration, and real-time search functionality. Ensuring a responsive and optimized user experience across all devices.',
      technologies: [
        'React.js',
        'Node.js',
        'Express.js',
        'MongoDB',
        'Redux Toolkit',
        'JWT Authentication',
        'TailwindCSS',
        'Context API',
        'Mongoose',
        'Daisy UI',
        'Lazy Loading',
      ],
      links: [
        {
          type: 'Website',
          href: 'https://ecommerce-website-lilac-ten.vercel.app/',
          icon: <Icons.globe className='size-3' />,
        },
        {
          type: 'Source',
          href: ' ',
          icon: <Icons.github className='size-3' />,
        },
      ],
      image: '',
      video: '',
    },
  ],
} as const;