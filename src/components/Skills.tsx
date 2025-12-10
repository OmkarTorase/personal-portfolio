import { 
  FaNodeJs, 
  FaReact, 
  FaAngular, 
  FaJava, 
  FaPython, 
  FaDatabase, 
  FaGitAlt 
} from 'react-icons/fa'
import { 
  SiTypescript, 
  SiSharp, 
  SiDotnet, 
  SiSpringboot, 
  SiMysql, 
  SiPostgresql, 
  SiCplusplus,
  SiPrisma
} from 'react-icons/si'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', icon: <FaNodeJs /> },
        { name: 'Spring Boot', icon: <SiSpringboot /> },
        { name: 'ASP.NET Core Web API', icon: <SiDotnet /> },
        { name: 'Java', icon: <FaJava /> },
        { name: 'C#', icon: <SiSharp /> },
        { name: 'Prisma ORM', icon: <SiPrisma /> },
        { name: 'Entity Framework Core', icon: <SiDotnet /> },
        { name: 'Redis', icon: <FaDatabase /> },
      ],
    },
    {
      title: 'Frontend',
      skills: [
        { name: 'React', icon: <FaReact /> },
        { name: 'Angular', icon: <FaAngular /> },
        { name: 'TypeScript', icon: <SiTypescript /> },
        { name: 'JavaScript', icon: <SiTypescript /> },
      ],
    },
    {
      title: 'Programming Languages',
      skills: [
        { name: 'C#', icon: <SiSharp /> },
        { name: 'Java', icon: <FaJava /> },
        { name: 'Python', icon: <FaPython /> },
        { name: 'C++', icon: <SiCplusplus /> },
      ],
    },
    {
      title: 'Databases',
      skills: [
        { name: 'SQL Server', icon: <FaDatabase /> },
        { name: 'MySQL', icon: <SiMysql /> },
        { name: 'PostgreSQL', icon: <SiPostgresql /> },
      ],
    },
    {
      title: 'Tools & Concepts',
      skills: [
        { name: 'Git', icon: <FaGitAlt /> },
        { name: 'REST APIs', icon: <FaDatabase /> },
        { name: 'OOP', icon: <FaDatabase /> },
      ],
    },
  ]

  return (
    <section id="skills" className="py-32 px-4 relative">
      {/* Background Decoration */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Skills & Technologies
            </span>
          </h2>
          <div className="h-1 w-24 mx-auto bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
          <p className="text-gray-400 mt-4 text-lg">Technologies I work with to bring ideas to life</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => (
            <div
              key={idx}
              className="glass-strong rounded-2xl p-8 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 card-hover group"
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-3xl">
                    {idx === 0 ? '⚙️' : idx === 1 ? '🎨' : idx === 2 ? '💻' : idx === 3 ? '🗄️' : '🛠️'}
                  </span>
                </div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                  {category.title}
                </h3>
              </div>
              <div className="space-y-4">
                {category.skills.map((skill, skillIdx) => (
                  <div
                    key={skillIdx}
                    className="flex items-center gap-4 p-3 rounded-xl glass hover:glass-strong transition-all duration-300 group/skill"
                  >
                    <span className="text-2xl group-hover/skill:scale-125 transition-transform duration-300">{skill.icon}</span>
                    <span className="text-gray-300 group-hover/skill:text-white transition-colors duration-300 font-medium">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
