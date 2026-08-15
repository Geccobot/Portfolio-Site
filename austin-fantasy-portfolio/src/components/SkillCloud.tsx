const skills = [
  "React",
  "TypeScript",
  "Responsive UI",
  "React Query",
  "Zustand",
  "Accessibility",
  "Node.js",
  "Express",
  "PostgreSQL",
  "Prisma",
  "Redis",
  "Jest",
  "React Testing Library",
  "Godot",
  "GDScript",
  "C#",
  "Git",
  "GitHub Actions",
  "Docker",
  "AWS",
  "Pulumi",
  "CI/CD",
  "CloudWatch",
  "SNS",
  "Game UX",
  "Systems Design",
  "Interaction Design",
  "Agile Development",
  
];

export function SkillCloud() {
  return (
    <div className="skill-cloud" aria-label="Technical skills">
      {skills.map((skill, index) => (
        <span key={skill} className={`skill-chip skill-chip--${(index % 5) + 1}`}>
          {skill}
        </span>
      ))}
    </div>
  );
}
