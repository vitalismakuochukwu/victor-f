import React from 'react'

const ServicesSection = () => {
  const services = [
    {
      title: "Relentless Power Supply",
      description: "Experience absolute continuity with our industrial-grade power infrastructure and autonomous solar backups. Darkness is not an option.",
      icon: (
        <svg className="w-12 h-12 text-[#800020]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      title: "Hyper-Speed Connectivity",
      description: "Dominate the digital realm with campus-wide fiber optics. Blazing fast, low-latency internet engineered for high-performance research.",
      icon: (
        <svg className="w-12 h-12 text-[#800020]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
        </svg>
      )
    },
    {
      title: "Fortress-Level Security",
      description: "Your safety is non-negotiable. Protected by elite 24/7 patrols, AI-enhanced surveillance, and biometric access protocols.",
      icon: (
        <svg className="w-12 h-12 text-[#800020]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      title: "Pristine Water Systems",
      description: "Advanced filtration networks deliver crystal-clear, potable water to every facility, ensuring hygiene and health standards are exceeded.",
      icon: (
        <svg className="w-12 h-12 text-[#800020]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      )
    }
  ];

  return (
    <section id="services" className="py-20 bg-white" style={{ backgroundImage: 'repeating-linear-gradient(45deg, rgba(128, 0, 32, 0.1) 0px, rgba(128, 0, 32, 0.1) 1px, transparent 1px, transparent 20px)' }}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-[#800020] font-bold tracking-widest uppercase text-sm">Why Choose Us</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Elite Campus Amenities</h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Experience a living standard that refuses to compromise. We provide the infrastructure; you provide the brilliance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 border-b-4 border-transparent hover:border-[#800020] group">
              <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-black mb-3 group-hover:text-[#800020] transition-colors">{service.title}</h3>
              <p className="text-gray-800 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServicesSection