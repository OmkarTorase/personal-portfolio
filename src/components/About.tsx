const About = () => {
  return (
    <section id="about" className="py-32 px-4 relative">
      {/* Background Decoration */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <div className="h-1 w-24 mx-auto bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Side - Main Content */}
          <div className="space-y-6">
            <div className="glass-strong rounded-2xl p-8 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 card-hover">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-2xl">👋</span>
                </div>
                <h3 className="text-2xl font-bold text-blue-400">Hello!</h3>
              </div>
              <p className="text-gray-300 text-lg leading-relaxed">
                I'm Omkar, a passionate Full Stack Developer who loves turning complex problems into elegant solutions. 
                With a strong foundation in Computer Engineering and advanced training from CDAC, I've dedicated myself to mastering 
                the art of building robust, scalable applications that make a real difference.
              </p>
            </div>

            <div className="glass-strong rounded-2xl p-8 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 card-hover">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-2xl">💼</span>
                </div>
                <h3 className="text-2xl font-bold text-purple-400">Current Role</h3>
              </div>
              <p className="text-gray-300 text-lg leading-relaxed">
                Currently crafting enterprise-grade solutions at Shaurya Technosoft, I thrive in the dynamic world of modern web 
                development. My toolkit includes Node.js, TypeScript, React, Spring Boot, and ASP.NET Core – but more importantly, 
                I bring curiosity, attention to detail, and a commitment to writing clean, maintainable code.
              </p>
            </div>
          </div>

          {/* Right Side - Highlights */}
          <div className="space-y-6">
            <div className="glass-strong rounded-2xl p-8 hover:shadow-2xl hover:shadow-pink-500/20 transition-all duration-500 card-hover">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-red-600 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-2xl">🚀</span>
                </div>
                <h3 className="text-2xl font-bold text-pink-400">What Drives Me</h3>
              </div>
              <p className="text-gray-300 text-lg leading-relaxed">
                The intersection of elegant backend architecture and intuitive user experiences. Whether I'm designing 
                RESTful APIs, optimizing database queries, or building responsive frontends, I'm always focused on delivering value 
                through technology.
              </p>
            </div>

            <div className="glass-strong rounded-2xl p-8 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500 card-hover">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-2xl">🎯</span>
                </div>
                <h3 className="text-2xl font-bold text-cyan-400">Beyond Code</h3>
              </div>
              <p className="text-gray-300 text-lg leading-relaxed">
                I'm a continuous learner who stays updated with the latest tech trends, a problem-solver who enjoys 
                tackling challenging algorithms, and a team player who believes collaboration breeds innovation. When I'm not coding, 
                you'll find me playing chess or cricket! ♟️🏏
              </p>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
          {[
            { number: '2+', label: 'Years Learning', icon: '📚' },
            { number: '10+', label: 'Projects Built', icon: '💻' },
            { number: '8+', label: 'Technologies', icon: '🛠️' },
            { number: '100%', label: 'Dedication', icon: '⚡' },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="glass-strong rounded-xl p-6 text-center hover:scale-110 transition-transform duration-300 card-hover"
            >
              <div className="text-4xl mb-2">{stat.icon}</div>
              <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-1">
                {stat.number}
              </div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
