import { FaEnvelope, FaPhone, FaLinkedin } from 'react-icons/fa'

const Contact = () => {
  const contactInfo = [
    {
      icon: <FaEnvelope />,
      label: 'Email',
      value: 'toraseomkar@gmail.com',
      href: 'mailto:toraseomkar@gmail.com',
    },
    {
      icon: <FaPhone />,
      label: 'Phone',
      value: '+91 9373749899',
      href: 'tel:+919373749899',
    },
    {
      icon: <FaLinkedin />,
      label: 'LinkedIn',
      value: 'omkar-torase07',
      href: 'https://linkedin.com/in/omkar-torase07',
    },
  ]

  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">Get In Touch</h2>
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-8 shadow-xl">
          <p className="text-gray-300 text-lg text-center mb-8">
            I'm always open to discussing new projects, creative ideas, or
            opportunities to be part of your visions. Feel free to reach out!
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {contactInfo.map((contact, idx) => (
              <a
                key={idx}
                href={contact.href}
                target={contact.label === 'LinkedIn' ? '_blank' : undefined}
                rel={contact.label === 'LinkedIn' ? 'noopener noreferrer' : undefined}
                className="flex flex-col items-center p-6 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-all duration-300 transform hover:scale-105"
              >
                <div className="text-4xl text-blue-400 mb-3">{contact.icon}</div>
                <h3 className="text-lg font-semibold text-gray-200 mb-2">
                  {contact.label}
                </h3>
                <p className="text-gray-400 text-sm text-center break-all">
                  {contact.value}
                </p>
              </a>
            ))}
          </div>
        </div>

        <footer className="mt-12 text-center text-gray-400">
          <p>© 2025 Omkar Torase. All rights reserved.</p>
        </footer>
      </div>
    </section>
  )
}

export default Contact
