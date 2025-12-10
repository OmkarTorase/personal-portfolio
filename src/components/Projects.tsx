import { FaGithub } from 'react-icons/fa'

const Projects = () => {
  const projects = [
    {
      title: 'Ticket Based Support System',
      company: 'CDAC Final Project',
      period: 'Dec 2024 – Feb 2025',
      technologies: ['Java', 'Spring Boot', 'MySQL', 'React', 'REST API'],
      description:
        'A comprehensive support portal designed to streamline customer service operations. Features include intelligent ticket routing, real-time status tracking, priority management, and automated feedback collection.',
      highlights: [
        'Architected RESTful APIs with Spring Boot for efficient ticket management and user authentication',
        'Built responsive React frontend with real-time updates and intuitive UI/UX',
        'Implemented role-based access control for customers, support agents, and administrators',
        'Integrated email notifications for ticket updates and resolution tracking',
      ],
      github: 'https://github.com/KD-J020/CDAC_FinalProject_KD3_KDJ020.git',
    },
    {
      title: 'Automatic Number Plate Recognition (ANPR)',
      company: 'B.Tech Final Year Project',
      period: 'Sep 2023 – Mar 2024',
      technologies: ['Python', 'YOLOv8', 'EasyOCR', 'OpenCV', 'Computer Vision'],
      description:
        'An intelligent real-time license plate detection and recognition system leveraging state-of-the-art deep learning and OCR technologies for accurate vehicle identification in various lighting and weather conditions.',
      highlights: [
        'Trained YOLOv8 model for high-accuracy license plate detection in real-time video streams',
        'Integrated EasyOCR for robust character recognition with 95%+ accuracy',
        'Developed preprocessing pipeline to handle different plate formats and image qualities',
        'Optimized for real-time performance with efficient frame processing algorithms',
      ],
    },
  ]

  return (
    <section id="projects" className="py-32 px-4 relative">
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          <div className="h-1 w-24 mx-auto bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
          <p className="text-gray-400 mt-4 text-lg">Building solutions that make a difference</p>
        </div>

        <div className="space-y-12">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="glass-strong rounded-3xl p-8 md:p-10 hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-500 card-hover group"
            >
              <div className="flex flex-wrap justify-between items-start mb-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <span className="text-2xl">{idx === 0 ? '' : ''}</span>
                    </div>
                    <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                      {project.title}
                    </h3>
                  </div>
                  <p className="text-gray-400 text-lg mb-4">
                    <span className="font-semibold text-purple-400">{project.company}</span>  {project.period}
                  </p>
                </div>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link glass hover:glass-strong px-6 py-3 rounded-xl transition-all duration-300 flex items-center gap-3 hover:scale-105"
                  >
                    <FaGithub size={24} className="group-hover/link:text-purple-400 transition-colors" />
                    <span className="font-semibold">View Code</span>
                  </a>
                )}
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.map((tech, techIdx) => (
                  <span
                    key={techIdx}
                    className="px-4 py-2 glass rounded-full text-sm font-medium hover:glass-strong transition-all duration-300 hover:scale-105"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                {project.description}
              </p>

              {project.highlights && (
                <div className="glass rounded-2xl p-6">
                  <h4 className="text-xl font-semibold text-purple-400 mb-4 flex items-center gap-2">
                    <span></span> Key Achievements
                  </h4>
                  <ul className="space-y-3">
                    {project.highlights.map((highlight, hIdx) => (
                      <li
                        key={hIdx}
                        className="flex items-start gap-3 text-gray-300"
                      >
                        <span className="text-blue-400 mt-1"></span>
                        <span className="leading-relaxed">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
