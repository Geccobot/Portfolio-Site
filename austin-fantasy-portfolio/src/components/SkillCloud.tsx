const groups = {
  "Languages": [
    "JavaScript",
    "TypeScript",
    "Python",
    "C#",
    "SQL",
    "GDScript",
    "HTML",
    "CSS"
  ],
  "Frontend": [
    "React",
    "Next.js",
    "Vite",
    "Tailwind CSS",
    "React Query",
    "Zustand",
    "Redux Toolkit",
    "Responsive UI",
    "Accessibility"
  ],
  "Backend": [
    "Node.js",
    "Express",
    "ASP.NET Core",
    ".NET",
    "REST APIs",
    "JWT",
    "ASP.NET Identity"
  ],
  "Mobile": [
    "React Native",
    "Expo",
    "Expo Router",
    "AsyncStorage",
    "Firebase Auth"
  ],
  "Data": [
    "PostgreSQL",
    "Firestore",
    "Redis",
    "Prisma",
    "Entity Framework Core",
    "Relational Database Design"
  ],
  "Cloud & DevOps": [
    "AWS",
    "S3",
    "CloudFront",
    "RDS",
    "CloudWatch",
    "SNS",
    "Cloudflare Pages",
    "Render",
    "Docker",
    "Pulumi",
    "GitHub Actions",
    "CI/CD",
    "Dev Containers"
  ],
  "Testing & Tools": [
    "Git",
    "GitHub",
    "Jest",
    "Vitest",
    "React Testing Library",
    "Unit Testing",
    "Integration Testing",
    "npm",
    "Postman"
  ],
  "Game & Product Design": [
    "Godot",
    "Game Engine Architecture",
    "Gameplay Programming",
    "Game UX",
    "Systems Design",
    "Interaction Design",
    "Multiplayer Systems",
    "Team Leadership",
    "Agile Development"
  ]
};
export function SkillCloud() {
 return <div className="skill-groups">{Object.entries(groups).map(([name, skills]) => <section className="skill-group" key={name}><h3>{name}</h3><div className="skill-cloud">{skills.map((skill,index)=><span key={skill} className={`skill-chip skill-chip--${(index % 5)+1}`}>{skill}</span>)}</div></section>)}</div>;
}
