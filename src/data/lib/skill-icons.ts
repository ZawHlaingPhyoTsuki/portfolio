export type SkillType = {
  name: string;
  icon?: string;
  iconDark?: string;
};

type SkillCategory = {
  title: string;
  description: string;
  skills: readonly SkillType[];
};

type Skills = {
  readonly frontend: SkillCategory;
  readonly backend: SkillCategory;
  readonly databases: SkillCategory;
  readonly tools: SkillCategory;
};

export const skillsData = {
  frontend: {
    title: 'Frontend',
    description: 'Languages, frameworks, and libraries for the client side',
    skills: [
      { name: 'TypeScript', icon: '/skills/typescript.svg' },
      { name: 'JavaScript', icon: '/skills/javascript.svg' },
      { name: 'HTML5', icon: '/skills/html.svg' },
      { name: 'CSS3', icon: '/skills/css.svg' },
      { name: 'React', icon: '/skills/react-light.svg' },
      { name: 'React Native', icon: '/skills/reactnative.svg' },
      { name: 'Next.js', icon: '/skills/nextjs-dark.svg' },
      {
        name: 'TanStack Start',
        icon: '/skills/tanstack-light.svg',
        iconDark: '/skills/tanstack-dark.svg',
      },
      { name: 'TailwindCSS', icon: '/skills/tailwindcss-dark.svg' },
      { name: 'shadcn UI', icon: '/skills/shadcnui.svg' },
      { name: 'Redux Toolkit', icon: '/skills/redux.svg' },
      { name: 'RTK Query', icon: '/skills/redux.svg' },
      { name: 'Zustand', icon: '/skills/zustand.svg' },
      { name: 'React Hook Form', icon: '/skills/reacthookform.svg' },
      { name: 'TanStack Query', icon: '/skills/reactquery.svg' },
      { name: 'TanStack Table', icon: '/skills/reactquery.svg' },
      { name: 'TanStack Form', icon: '/skills/tanstack-form.svg' },
      { name: 'Motion', icon: '/skills/motion.svg' },
    ],
  },
  backend: {
    title: 'Backend',
    description: 'Languages, frameworks, and services for the server side',
    skills: [
      { name: 'Node.js', icon: '/skills/nodejs-dark.svg' },
      { name: 'Express', icon: '/skills/expressjs-dark.svg' },
      { name: 'NestJS', icon: '/skills/nestjs-dark.svg' },
      { name: 'Java', icon: '/skills/java-dark.svg' },
      { name: 'Spring Boot', icon: '/skills/spring-dark.svg' },
      { name: 'PHP', icon: '/skills/php-dark.svg' },
      { name: 'Laravel', icon: '/skills/laravel-dark.svg' },
      { name: 'Python', icon: '/skills/python-dark.svg' },
      { name: 'Rust', icon: '/skills/rust-light.svg', iconDark: '/skills/rust-dark.svg' },
      { name: 'GraphQL', icon: '/skills/graphql-dark.svg' },
      { name: 'Apollo', icon: '/skills/apollo.svg' },
      { name: 'BetterAuth', icon: '/skills/betterauth.svg' },
    ],
  },
  databases: {
    title: 'Databases & ORMs',
    description: 'Database systems and data access tools',
    skills: [
      { name: 'PostgreSQL', icon: '/skills/postgresql-dark.svg' },
      { name: 'MySQL', icon: '/skills/mysql-dark.svg' },
      { name: 'MongoDB', icon: '/skills/mongodb.svg' },
      { name: 'SQLite', icon: '/skills/sqlite.svg' },
      { name: 'Prisma', icon: '/skills/prisma.svg' },
      {
        name: 'Drizzle',
        icon: '/skills/drizzle-orm-light.svg',
        iconDark: '/skills/drizzle-orm-dark.svg',
      },
      { name: 'Mongoose', icon: '/skills/mongodb.svg' },
    ],
  },
  tools: {
    title: 'Tools',
    description: 'DevOps, testing, and developer tooling',
    skills: [
      { name: 'Docker', icon: '/skills/docker.svg' },
      { name: 'Git', icon: '/skills/git.svg' },
      { name: 'Tauri', icon: '/skills/tauri.svg' },
      { name: 'Vite' },
      { name: 'Expo', icon: '/skills/expo.svg' },
      { name: 'Bun', icon: '/skills/bun.svg' },
      { name: 'Pnpm', icon: '/skills/pnpm.svg' },
      { name: 'Npm', icon: '/skills/npm.svg' },
      { name: 'Biome', icon: '/skills/biome.svg' },
      { name: 'Vitest', icon: '/skills/vitest-dark.svg' },
      { name: 'Jest', icon: '/skills/jest.svg' },
      { name: 'React Testing Library', icon: '/skills/rtl.svg' },
      { name: 'Zod', icon: '/skills/zod.svg' },
      { name: 'Swagger', icon: '/skills/swagger.svg' },
      { name: 'Firecrawl', icon: '/skills/firecrawl.svg', iconDark: '/skills/firecrawl-dark.svg' },
      {
        name: 'Vercel AI SDK',
        icon: '/skills/ai-sdk-logotype-light.svg',
        iconDark: '/skills/ai-sdk-logotype-dark.svg',
      },
      { name: 'Supertest' },
      { name: 'Azure', icon: '/skills/azure.svg' },
      { name: 'Vercel', icon: '/skills/vercel.svg' },
      {
        name: 'Oxc',
        icon: '/skills/oxc-light.svg',
        iconDark: '/skills/oxc-dark.svg',
      },
      {
        name: 'Neon',
        icon: '/skills/neon-logomark-light-color.svg',
        iconDark: '/skills/neon-logomark-dark-color.svg',
      },
      { name: 'Turborepo', icon: '/skills/turborepo-icon.svg' },
    ],
  },
} as const satisfies Skills;

export const allSkills: SkillType[] = Object.values(skillsData).flatMap((category) => [
  ...category.skills,
]);

export type SkillName = (typeof skillsData)[keyof typeof skillsData]['skills'][number]['name'];

export const findSkill = (name: string): SkillType | undefined =>
  allSkills.find((skill) => skill.name === name);
