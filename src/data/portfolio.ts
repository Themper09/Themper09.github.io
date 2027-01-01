export type ProjectCategory = 'dev' | 'soporte';

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  year: string;
  category: ProjectCategory;
  categoryLabel: string;
  stack: string;
  metric: string;
  problem: string;
  action: string;
  impact: string;
  url?: string;
  image?: string;
  svgType: 'terminal-web' | 'network' | 'hardware' | 'mobile-web';
}

export interface EducationItem {
  title: string;
  institution: string;
  period: string;
  detail: string;
}

export interface ServiceItem {
  name: string;
  detail: string;
}

export const PROFILE = {
  brand: 'Samuel Diaz',
  fullName: 'Samuel David Díaz Díaz',
  eyebrow: 'Diseño Web',
  seoHeadline: 'Samuel Díaz, técnico en sistemas en Barranquilla',
  slogan: 'Reparo lo que falla. Construyo lo que falta',
  summary:
    'Mantenimiento de equipos, bases de datos y desarrollo web.',
  proof: [
    '2 años de experiencia',
    '12 negocios atendidos',
    'Respuesta en menos de 24 h',
  ],
  location: 'Colombia',
  email: 'davsam651@gmail.com',
  phoneDisplay: '+57 301 811 1803',
  whatsappUrl: 'https://wa.me/573018111803?text=Hola%20Samuel%2C%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20hablar%20contigo.',
  githubUrl: 'https://github.com/Themper09',
  linkedinUrl: 'https://www.linkedin.com/in/samuel-d%C3%ADaz-705b71452/',
  languages: [
    { name: 'Español', level: 'nativo' },
    { name: 'Inglés', level: 'B2' },
  ],
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'themper-v1-3',
    number: '01',
    title: 'Themper V1 — Web Security Scanner',
    year: '2026',
    category: 'dev',
    categoryLabel: 'Desarrollo',
    stack: 'Python · Web Security · HTML/JSON',
    metric: 'En línea',
    problem: 'Necesidad de auditar cabeceras, CORS, CVEs y secretos de forma rápida.',
    action: 'Desarrollé Themper V1 con interfaz web y exportación de reportes en HTML y JSON.',
    impact: 'Escáner de seguridad web en línea con análisis de cabeceras, CORS, CVEs y DNS.',
    url: 'https://themperz.vercel.app',
    image: `${import.meta.env.BASE_URL}/themper-preview.png`,
    svgType: 'terminal-web',
  },
  {
    id: 'sd-movimiento-digital',
    number: '02',
    title: 'SD Movimiento Digital',
    year: '2026',
    category: 'dev',
    categoryLabel: 'Desarrollo',
    stack: 'HTML, CSS, JavaScript, WhatsApp API',
    metric: 'Recorrido en 3 etapas',
    problem: 'Negocios de barrio en Barranquilla sin presencia digital ni canal directo de pedidos.',
    action: 'Diseñé marca, recorrido del cliente en 3 etapas y sitios web con menú, horarios y botón de WhatsApp.',
    impact: 'Sitios web para negocios locales listos para recibir consultas directas por WhatsApp.',
    svgType: 'mobile-web',
  },
  {
    id: 'soporte-tecnomaq',
    number: '03',
    title: 'Soporte Técnico · Tecnomaq Solutions',
    year: '2026',
    category: 'soporte',
    categoryLabel: 'Soporte',
    stack: 'Diagnóstico, Windows, Microsoft Office, Hardware',
    metric: 'Prácticas Formativas',
    problem: 'Equipos administrativos y operativos con lentitud, fallas de conexión y versiones desactualizadas de Office.',
    action: 'Ejecuté limpieza interna de hardware, diagnóstico físico/lógico, optimización de Windows y estandarización de Office.',
    impact: 'Mantenimiento preventivo y correctivo con menor tiempo de inactividad.',
    svgType: 'hardware',
  },
  {
    id: 'sistema-inventario',
    number: '04',
    title: 'Sistema de inventario web',
    year: '2026',
    category: 'dev',
    categoryLabel: 'Desarrollo',
    stack: 'HTML, CSS, PHP, MySQL',
    metric: 'Panel CRUD completo',
    problem: 'Control manual de productos y movimientos propenso a errores de conteo.',
    action: 'Construí un panel administrativo conectado a MySQL para registrar entradas, salidas y stock actual.',
    impact: 'Consulta rápida de existencias y trazabilidad desde cualquier navegador.',
    svgType: 'terminal-web',
  },
];

export type TechIcon =
  | 'html'
  | 'css'
  | 'js'
  | 'ts'
  | 'php'
  | 'python'
  | 'cpp'
  | 'bootstrap'
  | 'tailwind'
  | 'astro'
  | 'sql'
  | 'sqlite'
  | 'mongodb'
  | 'aws'
  | 'github'
  | 'hardware'
  | 'network'
  | 'os'
  | 'mobile';

export const SKILLS = {
  languages: [
    { name: 'HTML', icon: 'html' as TechIcon, hot: true },
    { name: 'CSS', icon: 'css' as TechIcon, hot: true },
    { name: 'JavaScript', icon: 'js' as TechIcon, hot: true },
    { name: 'TypeScript', icon: 'ts' as TechIcon, hot: true },
    { name: 'PHP', icon: 'php' as TechIcon, hot: false },
    { name: 'Python', icon: 'python' as TechIcon, hot: true },
    { name: 'C++', icon: 'cpp' as TechIcon, hot: false },
    { name: 'Bootstrap', icon: 'bootstrap' as TechIcon, hot: false },
    { name: 'Tailwind CSS', icon: 'tailwind' as TechIcon, hot: true },
    { name: 'Astro', icon: 'astro' as TechIcon, hot: true },
  ],
  databases: [
    { name: 'SQL', icon: 'sql' as TechIcon, hot: true },
    { name: 'SQLite', icon: 'sqlite' as TechIcon, hot: false },
    { name: 'MongoDB', icon: 'mongodb' as TechIcon, hot: true },
  ],
  infrastructure: [
    { name: 'AWS', icon: 'aws' as TechIcon, hot: true },
    { name: 'GitHub', icon: 'github' as TechIcon, hot: true },
    { name: 'Mantenimiento PC', icon: 'hardware' as TechIcon, hot: true },
    { name: 'Diagnóstico de fallas', icon: 'hardware' as TechIcon, hot: true },
    { name: 'Windows', icon: 'os' as TechIcon, hot: false },
    { name: 'Linux', icon: 'os' as TechIcon, hot: false },
    { name: 'Office avanzado', icon: 'os' as TechIcon, hot: false },
    { name: 'Reparación de móviles', icon: 'mobile' as TechIcon, hot: false },
  ],
};

export const EDUCATION: EducationItem[] = [
  {
    title: 'Técnico Laboral Auxiliar en Sistemas Informáticos',
    institution: 'Politécnico Superior Latinoamericano',
    period: '2025 – 2026',
    detail: 'Mantenimiento de equipos, bases de datos y desarrollo web.',
  },
  {
    title: 'Diplomado en Emprendimiento Digital y Redes Sociales',
    institution: 'Politécnico Superior Latinoamericano',
    period: '2026',
    detail: 'Estrategia digital y presencia en línea para negocios.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    name: 'Mantenimiento y soporte PC',
    detail: 'Limpieza interna, cambio de pasta térmica, optimización de Windows y Office.',
  },
  {
    name: 'Páginas web para negocios',
    detail: 'Landing pages rápidas con catálogo, horarios y botón directo a WhatsApp.',
  },
  {
    name: 'Sistemas web y bases de datos',
    detail: 'Paneles administrativos, inventarios y control de datos con SQL, SQLite o MongoDB.',
  },
  {
    name: 'Automatización y scripts',
    detail: 'Herramientas en Python y consola para agilizar tareas y diagnósticos técnicos.',
  },
  {
    name: 'Soporte de dispositivos móviles',
    detail: 'Diagnóstico de software, respaldo de información y optimización básica.',
  },
];
