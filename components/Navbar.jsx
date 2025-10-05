import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-6 bg-white shadow-md fixed w-full z-50">
      <h1 className="text-2xl font-bold text-indigo-600">WebSypher</h1>
      <div className="space-x-6">
        <Link to="/" className="hover:text-indigo-600">Home</Link>
        <Link to="/about" className="hover:text-indigo-600">About</Link>
        <Link to="/services" className="hover:text-indigo-600">Services</Link>
        <Link to="/contact" className="hover:text-indigo-600">Contact</Link>
      </div>
    </nav>
  );
}
