import { FaCertificate } from 'react-icons/fa'

const Certificates = () => {
  const certificates = [
    {
      name: 'Post Graduate Diploma in Advanced Computing (PG-DAC)',
      issuer: 'CDAC',
    },
    {
      name: 'Java Programming',
      issuer: 'Udemy',
    },
  ]

  const hobbies = ['Chess', 'Cricket']

  return (
    <section id="certificates" className="py-20 px-4 bg-slate-900/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">
          Certificates & Hobbies
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Certificates */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-blue-400">
              Certificates
            </h3>
            <div className="space-y-4">
              {certificates.map((cert, idx) => (
                <div
                  key={idx}
                  className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-4 shadow-xl hover:shadow-2xl transition-all duration-300"
                >
                  <div className="flex items-start gap-3">
                    <FaCertificate className="text-blue-400 text-2xl mt-1" />
                    <div>
                      <h4 className="text-lg font-semibold text-gray-200 mb-1">
                        {cert.name}
                      </h4>
                      <p className="text-gray-400 text-sm">{cert.issuer}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hobbies */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-blue-400">
              Hobbies
            </h3>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 shadow-xl">
              <ul className="space-y-3">
                {hobbies.map((hobby, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-3 text-gray-300 text-lg"
                  >
                    <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                    {hobby}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Certificates
