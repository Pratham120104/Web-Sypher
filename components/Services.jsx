function Services() {
  const services = [
    { title: "Web Development", desc: "Custom websites and web apps built for speed and scalability." },
    { title: "UI/UX Design", desc: "Beautiful, modern, and user-friendly designs that engage users." },
    { title: "Mobile Apps", desc: "Cross-platform apps with smooth performance and usability." },
    { title: "Digital Marketing", desc: "Boost your business visibility with SEO and social campaigns." },
  ]

  return (
    <section className="py-20 text-center">
      <h2 className="text-3xl font-bold mb-10">Our Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-6 max-w-7xl mx-auto">
        {services.map((s, i) => (
          <div key={i} className="bg-white shadow-md rounded-lg p-6 hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-4">{s.title}</h3>
            <p className="text-gray-600">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Services
