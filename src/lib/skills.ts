import { Code2, Database, Globe, Server } from "lucide-react";

export const skills = [
    { 
        category: 'Frontend',
        icon: Globe, 
        items: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Angular'] 
    },
    { 
        category: 'Backend', 
        icon: Server, 
        items: ['Node.js', 'Express', 'NestJS', 'RESTful APIs', '.NET'] 
    },
    { 
        category: 'Database', 
        icon: Database, 
        items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Firebase'] 
    },
    { 
        category: 'DevOps', 
        icon: Code2, 
        items: ['Docker', 'Git', 'Vercel'] 
    }
  ];