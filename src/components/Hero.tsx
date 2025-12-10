import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa'

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-16 px-4 relative"
    >
      {/* Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full opacity-20 blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-gradient-to-r from-purple-600 to-pink-500 rounded-full opacity-20 blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      <div className="max-w-6xl mx-auto text-center relative z-10">
        {/* Profile Image Placeholder with Glow Effect */}
        <div className="mb-8 inline-block">
          <div className="w-40 h-40 mx-auto rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-1 animate-glow">
            <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-6xl font-bold bg-gradient-to-br from-blue-400 to-purple-500 bg-clip-text text-transparent">
              OT
            </div>
          </div>
        </div>

        <h1 className="text-6xl md:text-8xl font-bold mb-6 animate-fadeInUp">
          <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Omkar Anil Torase
          </span>
        </h1>
        
        <div className="mb-6 animate-fadeInUp" style={{animationDelay: '0.2s'}}>
          <h2 className="text-3xl md:text-4xl font-semibold bg-gradient-to-r from-gray-200 to-gray-400 bg-clip-text text-transparent inline-block">
            Full Stack Developer
          </h2>
          <div className="h-1 w-32 mx-auto mt-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
        </div>

        <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed animate-fadeInUp" style={{animationDelay: '0.4s'}}>
          Crafting scalable web applications with <span className="text-blue-400 font-semibold">Node.js</span>, 
          <span className="text-green-400 font-semibold"> Spring Boot</span>, 
          <span className="text-cyan-400 font-semibold"> React</span>, and 
          <span className="text-purple-400 font-semibold"> ASP.NET Core</span>
        </p>

        {/* Social Links */}
        <div className="flex justify-center gap-6 mb-12 animate-fadeInUp" style={{animationDelay: '0.6s'}}>
          <a
            href="https://linkedin.com/in/omkar-torase07"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative p-4 rounded-full bg-gradient-to-br from-blue-500/10 to-blue-600/10 hover:from-blue-500/30 hover:to-blue-600/30 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1"
          >
            <FaLinkedin size={28} className="text-blue-400 group-hover:text-blue-300 transition-colors" />
            <div className="absolute inset-0 rounded-full bg-blue-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </a>
          
          <a
            href="https://github.com/omkar-torase07"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative p-4 rounded-full bg-gradient-to-br from-gray-500/10 to-gray-600/10 hover:from-gray-500/30 hover:to-gray-600/30 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1"
          >
            <FaGithub size={28} className="text-gray-400 group-hover:text-gray-300 transition-colors" />
            <div className="absolute inset-0 rounded-full bg-gray-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </a>
          
          <a
            href="mailto:toraseomkar@gmail.com"
            className="group relative p-4 rounded-full bg-gradient-to-br from-purple-500/10 to-purple-600/10 hover:from-purple-500/30 hover:to-purple-600/30 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1"
          >
            <FaEnvelope size={28} className="text-purple-400 group-hover:text-purple-300 transition-colors" />
            <div className="absolute inset-0 rounded-full bg-purple-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </a>
          
          <a
            href="tel:+919373749899"
            className="group relative p-4 rounded-full bg-gradient-to-br from-pink-500/10 to-pink-600/10 hover:from-pink-500/30 hover:to-pink-600/30 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1"
          >
            <FaPhone size={28} className="text-pink-400 group-hover:text-pink-300 transition-colors" />
            <div className="absolute inset-0 rounded-full bg-pink-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </a>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-wrap justify-center gap-6 animate-fadeInUp" style={{animationDelay: '0.8s'}}>
          <a
            href="#contact"
            className="group relative px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full font-semibold text-lg overflow-hidden transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50"
          >
            <span className="relative z-10">Get In Touch</span>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </a>
          
          <a
            href="#projects"
            className="group relative px-8 py-4 rounded-full font-semibold text-lg border-2 border-purple-500/50 hover:border-purple-400 transition-all duration-300 transform hover:scale-105 glass"
          >
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">View My Work</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
