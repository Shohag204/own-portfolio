import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaDatabase,
  FaGitAlt,
  FaDocker,
  FaAws,
  FaFigma,
} from "react-icons/fa";
import {
  SiJavascript,
  SiTypescript,
  SiMongodb,
  SiPostgresql,
  SiExpress,
  SiTailwindcss,
  SiNextdotjs,
  SiRedux,
  SiMysql,
  SiFirebase,
  SiGraphql,
  SiPostman,
} from "react-icons/si";
import { TbBrandVscode } from "react-icons/tb";

const Skills = () => {
  const skillCategories = [
    {
      category: "Frontend Development",
      icon: <FaReact className="text-2xl" />,
      skills: [
        { name: "React", level: 90, icon: <FaReact /> },
        { name: "Next.js", level: 85, icon: <SiNextdotjs /> },
        { name: "JavaScript", level: 90, icon: <SiJavascript /> },
        { name: "TypeScript", level: 80, icon: <SiTypescript /> },
        { name: "Tailwind CSS", level: 95, icon: <SiTailwindcss /> },
        { name: "Redux", level: 75, icon: <SiRedux /> },
      ],
    },
    {
      category: "Backend Development",
      icon: <FaNodeJs className="text-2xl" />,
      skills: [
        { name: "Node.js", level: 85, icon: <FaNodeJs /> },
        { name: "Express.js", level: 85, icon: <SiExpress /> },
        { name: "REST APIs", level: 90, icon: <SiPostman /> },
        { name: "MongoDB", level: 85, icon: <SiMongodb /> },
        { name: "Firebase", level: 70, icon: <SiFirebase /> },
      ],
    },
  ];

  const certifications = [
    "Full Stack Web Development - Udemy",
    "React - The Complete Guide - Udemy",
    "Node.js Certification - freeCodeCamp",
  ];

  return (
    <section id="skills" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-left mb-16 relative">
            <div className="pl-5">
              <h2 className="text-sm bg-accent-foreground w-fit text-white px-4 py-2 rounded-full font-bold mb-2">
                Skills and Expertise
              </h2>
              <p className="text-sm text-muted-foreground max-w-xl ">
                Technologies and tools i use to bring ideas
              </p>
            </div>
            <div className="absolute top-0 left-0 w-1 h-full bg-accent-foreground rounded-full"></div>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {skillCategories.map((category, catIndex) => (
              <Card
                key={catIndex}
                className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                      {category.icon}
                    </div>
                    {category.category}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-primary text-lg">
                            {skill.icon}
                          </span>
                          <span className="font-medium">{skill.name}</span>
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {skill.level}%
                        </span>
                      </div>
                      {/* Progress Bar */}
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full transition-all duration-1000 ease-out hover:bg-primary/80"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional Skills Section */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Soft Skills */}
            <Card className="hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <CardTitle>Soft Skills</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Problem Solving",
                    "Team Collaboration",
                    "Communication",
                    "Time Management",
                    "Critical Thinking",
                    "Adaptability",
                    "Leadership",
                    "Attention to Detail",
                  ].map((skill, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="px-3 py-1.5 hover:bg-primary hover:text-primary-foreground transition-colors duration-300 cursor-default"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Certifications */}
            <Card className="hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <CardTitle>Certifications & Learning</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {certifications.map((cert, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2 text-muted-foreground hover:text-foreground transition-colors duration-300"
                    >
                      <span className="text-primary mt-1">✓</span>
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Tech Stack Icons Grid */}
          <div className="mt-16">
            <h3 className="text-2xl font-semibold text-center mb-8">
              Tech Stack
            </h3>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-6">
              {[
                { icon: <FaReact />, name: "React", color: "text-[#61DAFB]" },
                {
                  icon: <FaNodeJs />,
                  name: "Node.js",
                  color: "text-[#339933]",
                },
                {
                  icon: <SiJavascript />,
                  name: "JavaScript",
                  color: "text-[#F7DF1E]",
                },
                {
                  icon: <SiTypescript />,
                  name: "TypeScript",
                  color: "text-[#3178C6]",
                },
                {
                  icon: <SiMongodb />,
                  name: "MongoDB",
                  color: "text-[#47A248]",
                },
                {
                  icon: <SiPostgresql />,
                  name: "PostgreSQL",
                  color: "text-[#4169E1]",
                },
                {
                  icon: <SiTailwindcss />,
                  name: "Tailwind",
                  color: "text-[#06B6D4]",
                },
                { icon: <FaGitAlt />, name: "Git", color: "text-[#F05032]" },
                {
                  icon: <SiNextdotjs />,
                  name: "Next.js",
                  color: "text-foreground",
                },
                { icon: <FaDocker />, name: "Docker", color: "text-[#2496ED]" },
                { icon: <FaPython />, name: "Python", color: "text-[#3776AB]" },
                {
                  icon: <SiExpress />,
                  name: "Express",
                  color: "text-foreground",
                },
              ].map((tech, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-muted transition-all duration-300 hover:scale-110 cursor-default group"
                >
                  <div
                    className={`text-4xl ${tech.color} group-hover:scale-125 transition-transform duration-300`}
                  >
                    {tech.icon}
                  </div>
                  <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
