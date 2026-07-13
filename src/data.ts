import { Project, SkillGroup } from './types';

export const PERSONAL_INFO = {
  name: 'ABISHEK JOEL E',
  title: 'B.Tech Student & AI Developer',
  tagline: 'Crafting intelligent systems, robust web solutions, and interactive dashboards.',
  bio: 'An innovative B.Tech student at St. Joseph’s College of Engineering with Experience in Full Stack Development and AI applications. Hackathon Winner experienced in leading teams, building impactful solutions, and solving real-world challenges, dedicated to engineering high-performance software creation.',
  email: 'eaj281@gmail.com',
  github: 'https://github.com/EAJ128',
  linkedin: 'https://www.linkedin.com/in/abishek-joel-e-6b8633287/',
  location: 'Chennai, Tamil Nadu, India',
  phone: '+91 9384016537',
  education: [
    {
      degree: 'Bachelor of Technology (B.Tech)',
      institution: 'St. Joseph’s College of Engineering',
      period: '2024 – 2028',
      location: 'Chennai, TamilNadu',
      grade: '8.99 CGPA (Upto 3 Semester)'
    }
  ],
  experience: [
    {
      role: 'Full Stack Developer',
      company: 'Aaron Pvt Ltd',
      period: '04/2024 – 05/2024',
      location: 'Tuticorin',
      description: 'Built a comprehensive Fire Management System designed to collect and visualize real-time incident data.',
      bullets: [
        'Designed interactive, real-time dashboards that improved emergency response decision-making speed by 40%.',
        'Implemented end-to-end data pipelines for streaming incident alerts safely across web client interfaces.'
      ]
    },
    {
      role: 'Front End Developer',
      company: 'Postulate Info Tech',
      period: '05/2025 – 06/2025',
      location: 'Tuticorin',
      description: 'Designed and optimized the client-facing storefront frontend of an e-commerce platform.',
      bullets: [
        'Improved UI responsiveness and cross-device compatibility across legacy browsers and mobile screens.',
        'Successfully increased customer engagement and reduced overall bounce rates by 30% through pixel-perfect optimization.'
      ]
    }
  ],
  awards: [
    {
      title: 'TN Police Hackathon',
      detail: 'Commended by the DGP for advancing cyber-related solutions for government applications. Finalist (2024).'
    },
    {
      title: 'TN Startup',
      detail: 'Awarded by the Founder of TN Startup for developing an innovative AI-driven solution.'
    },
    {
      title: 'Java Programming',
      detail: 'Completed Java Programming Course with 90% score.'
    },
    {
      title: 'C Programming',
      detail: 'Earned Elite Silver certification.'
    },
    {
      title: 'Coding Platform Progress',
      detail: 'Completed 200+ Problems on LeetCode, and 1500+ Problems on Other Platforms.'
    }
  ]
};

export const PROJECTS: Project[] = [];


export const SKILLS: SkillGroup[] = [
  {
    category: 'Programming Languages',
    icon: 'Code2',
    skills: [
      { name: 'Java', level: 90, icon: 'Code2' },
      { name: 'ReactJS', level: 92, icon: 'Atom' },
      { name: 'HTML/CSS/Javascript', level: 95, icon: 'FileCode' },
      { name: 'C/C++', level: 85, icon: 'Terminal' },
      { name: 'PostgreSQL', level: 88, icon: 'Database' },
      { name: 'MySQL', level: 86, icon: 'Database' }
    ]
  },
  {
    category: 'Tools & Platforms',
    icon: 'Layout',
    skills: [
      { name: 'Figma', level: 85, icon: 'Layout' },
      { name: 'Git & GitHub', level: 92, icon: 'GitMerge' },
      { name: 'Flutter', level: 80, icon: 'Smartphone' },
      { name: 'Microsoft Azure', level: 78, icon: 'Cloud' },
      { name: 'Notion', level: 90, icon: 'ClipboardCheck' }
    ]
  }
];
