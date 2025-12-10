import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa'

const Experience = () => {
  return (
    <section id="experience" className="py-32 px-4 relative">
      {/* Background Decoration */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-green-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl"></div>
      
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Professional Experience
            </span>
          </h2>
          <div className="h-1 w-24 mx-auto bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
          <p className="text-gray-400 mt-4 text-lg">My journey in software development</p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500"></div>
          
          <div className="space-y-12">
            {/* Experience Card */}
            <div className="relative pl-20">
              {/* Timeline Dot */}
              <div className="absolute left-5 top-8 w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full border-4 border-[#0a0a0f] shadow-lg shadow-blue-500/50 animate-pulse"></div>
              
              {/* Card */}
              <div className="glass-strong rounded-3xl p-8 hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-500 card-hover group">
                {/* Header */}
                <div className="flex flex-wrap justify-between items-start mb-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                        <FaBriefcase className="text-2xl text-white" />
                      </div>
                      <div>
                        <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                          Associate Software Developer
                        </h3>
                        <p className="text-xl text-purple-400 font-semibold mt-1">
                          Shaurya Technosoft Pvt Ltd
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Meta Info */}
                <div className="flex flex-wrap gap-6 mb-6">
                  <div className="flex items-center gap-2 text-gray-400">
                    <FaCalendarAlt className="text-blue-400" />
                    <span className="font-medium">May 2025 – Present</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <FaMapMarkerAlt className="text-pink-400" />
                    <span className="font-medium">Full-time</span>
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-blue-400 mb-3 flex items-center gap-2">
                    <span>🛠️</span> Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {['Node.js', 'TypeScript', 'Prisma ORM', 'PostgreSQL', 'React.js', 'Redis', 'Razorpay', 'REST APIs'].map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-4 py-2 glass rounded-full text-sm font-medium hover:glass-strong transition-all duration-300 hover:scale-105"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Responsibilities */}
                <div className="glass rounded-2xl p-6">
                  <h4 className="text-xl font-semibold text-purple-400 mb-4 flex items-center gap-2">
                    <span>💼</span> Key Responsibilities
                  </h4>
                  <ul className="space-y-3">
                    {[
                      'Developing enterprise-grade applications using modern tech stack including Node.js, TypeScript, and Prisma ORM',
                      'Designing and implementing scalable RESTful APIs with PostgreSQL database, ensuring optimal performance and security',
                      'Integrated Redis caching to optimize application performance and reduce database load for frequently accessed data',
                      'Successfully integrated Razorpay payment gateway for secure online transactions and bill payments',
                      'Building responsive Angular and React.js frontends with seamless API integration and intuitive user experiences',
                      'Implementing robust authentication and authorization mechanisms using JWT and role-based access control',
                      'Collaborating with cross-functional teams to deliver high-quality software solutions on schedule',
                      'Writing clean, maintainable code following SOLID principles and industry best practices',
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-gray-300">
                        <span className="text-blue-400 mt-1 text-lg">▹</span>
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Achievements Badge */}
                <div className="mt-6 flex flex-wrap gap-4">
                  <div className="glass-strong px-6 py-3 rounded-xl flex items-center gap-2">
                    <span className="text-2xl">🚀</span>
                    <div>
                      <p className="text-sm text-gray-400">Impact</p>
                      <p className="text-lg font-bold text-green-400">Production Ready Solutions</p>
                    </div>
                  </div>
                  <div className="glass-strong px-6 py-3 rounded-xl flex items-center gap-2">
                    <span className="text-2xl">⚡</span>
                    <div>
                      <p className="text-sm text-gray-400">Growth</p>
                      <p className="text-lg font-bold text-blue-400">Continuous Learning</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
