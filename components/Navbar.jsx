import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-indigo-600">WebSypher</Link>
        <div className="space-x-6">
          <Link to="/" className="hover:text-indigo-600">Home</Link>
          <Link to="/about" className="hover:text-indigo-600">About</Link>
          <Link to="/services" className="hover:text-indigo-600">Services</Link>
          <Link to="/testimonials" className="hover:text-indigo-600">Testimonials</Link>
          <Link to="/contact" className="hover:text-indigo-600">Contact</Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
