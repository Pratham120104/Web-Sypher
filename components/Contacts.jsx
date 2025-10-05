import { useState } from "react";
import { Mail, Phone, Globe } from "lucide-react";

export default function Contacts() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  return (
    <section className="py-16 bg-gray-50 px-6">
      <h2 className="text-3xl font-bold text-center mb-10">Contact Us</h2>
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        
        {/* Contact Info */}
        <div className="space-y-4 text-gray-700">
          <p className="flex items-center gap-3"><Mail /> contact@websypher.com</p>
          <p className="flex items-center gap-3"><Phone /> +91 98765 43210</p>
          <p className="flex items-center gap-3"><Globe /> www.websypher.com</p>
        </div>

        {/* Form */}
        <form className="space-y-4">
          <input placeholder="Your Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" />
          <input type="email" placeholder="Your Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input" />
          <textarea placeholder="Your Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="textarea" />
          <button className="w-full bg-indigo-600 text-white hover:bg-indigo-700">Send Message</button>
        </form>
      </div>
    </section>
  );
}
