import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section className="h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-center px-6">
      <div>
        <h1 className="text-5xl font-bold mb-4">Build Your Digital Future with WebSypher</h1>
        <p className="text-lg mb-6">We craft modern websites, apps, and digital solutions that make businesses thrive.</p>
        <Link to="/services" className="bg-white text-indigo-600 px-6 py-3 rounded-full font-semibold shadow-md hover:bg-gray-200">Explore Services</Link>
      </div>
    </section>
  )
}

export default Hero
