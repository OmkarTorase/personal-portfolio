import { FaGraduationCap } from 'react-icons/fa'

const Education = () => {
  const education = [
    {
      degree: 'Post Graduate Diploma in Advanced Computing',
      institution: 'CDAC – Sunbeam Infotech Pvt Ltd',
      period: '2024 – 2025',
      score: 'Aggregate: 68%',
    },
    {
      degree: 'B.Tech in Computer Engineering',
      institution: 'Shivaji University, Kolhapur',
      period: '2020 – 2024',
      score: 'Aggregate: 79.23%',
    },
    {
      degree: 'HSC',
      institution: 'Maharashtra State Board',
      period: '2020',
      score: '73.38%',
    },
    {
      degree: 'SSC',
      institution: 'Maharashtra State Board',
      period: '2018',
      score: '85%',
    },
  ]

  return (
    <section id="education" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">Education</h2>
        <div className="space-y-6">
          {education.map((edu, idx) => (
            <div
              key={idx}
              className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02]"
            >
              <div className="flex items-start gap-4">
                <FaGraduationCap className="text-blue-400 text-3xl mt-1" />
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-blue-400 mb-2">
                    {edu.degree}
                  </h3>
                  <p className="text-gray-300 mb-1">{edu.institution}</p>
                  <div className="flex flex-wrap justify-between text-gray-400 text-sm">
                    <span>{edu.period}</span>
                    <span className="font-semibold">{edu.score}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
