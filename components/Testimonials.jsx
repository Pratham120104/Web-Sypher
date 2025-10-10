function Testimonials() {
  const testimonials = [
    { name: "Alice Johnson", feedback: "WebSypher transformed our website into a modern platform. Sales boosted 40%!" },
    { name: "Mark Thompson", feedback: "Great team, innovative solutions. They delivered our app ahead of schedule." },
    { name: "Sophia Lee", feedback: "Fantastic UI/UX design. Our customers love the new look and feel." },
  ]

  return (
    <section className="py-20 bg-gray-100 text-center">
      <h2 className="text-3xl font-bold mb-10">What Clients Say</h2>
      <div className="grid md:grid-cols-3 gap-8 px-6 max-w-7xl mx-auto">
        {testimonials.map((t, i) => (
          <div key={i} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <p className="italic text-gray-700 mb-4">"{t.feedback}"</p>
            <h4 className="font-semibold">{t.name}</h4>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Testimonials
