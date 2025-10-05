import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, Globe, Twitter, Linkedin } from "lucide-react";

export default function WebSypherLanding() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const services = [
    { title: "Web Development", desc: "Custom websites tailored for your business." },
    { title: "UI/UX Design", desc: "Modern, user-friendly design for all platforms." },
    { title: "SEO Optimization", desc: "Rank higher and grow your online visibility." },
    { title: "Cloud Solutions", desc: "Scalable cloud-based integrations." },
  ];

  const testimonials = [
    { name: "Amit Sharma", text: "WebSypher transformed our online presence — highly recommended!" },
    { name: "Sophia Lee", text: "The team delivered a sleek, fast, and user-friendly site for us." },
    { name: "David Wilson", text: "Professional, innovative, and reliable service." },
  ];

  return (
    <div className="font-sans text-gray-800">
      {/* Hero Section */}
      <section className="h-screen flex flex-col justify-center items-center bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-center p-6">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-bold mb-4"
        >
          WebSypher
        </motion.h1>
        <p className="text-xl max-w-xl mb-6">
          Empowering your business with modern web solutions, design, and strategy.
        </p>
        <Button className="bg-white text-indigo-600 font-semibold rounded-2xl px-6 py-3 shadow-lg hover:scale-105 transition">
          Get Started
        </Button>
      </section>

      {/* About Section */}
      <section className="py-16 px-6 max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">About Us</h2>
        <p className="text-lg text-gray-600">
          At WebSypher, we specialize in creating cutting-edge digital experiences.
          From concept to execution, our team ensures your brand thrives online.
        </p>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gray-50 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">Our Services</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {services.map((service, i) => (
            <Card key={i} className="rounded-2xl shadow-md hover:shadow-lg transition">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm">{service.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">Testimonials</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((t, i) => (
            <Card key={i} className="rounded-2xl shadow-md bg-white p-6">
              <p className="italic mb-4">“{t.text}”</p>
              <span className="font-semibold">— {t.name}</span>
            </Card>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-gray-50 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">Contact Us</h2>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Contact Info */}
          <div className="space-y-4 text-gray-700">
            <p className="flex items-center gap-3"><Mail /> contact@websypher.com</p>
            <p className="flex items-center gap-3"><Phone /> +91 98765 43210</p>
            <p className="flex items-center gap-3"><Globe /> www.websypher.com</p>
          </div>

          {/* Contact Form */}
          <form className="space-y-4">
            <Input placeholder="Your Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <Input type="email" placeholder="Your Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <Textarea placeholder="Your Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            <Button className="w-full bg-indigo-600 text-white hover:bg-indigo-700">Send Message</Button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-indigo-600 text-white py-6 text-center">
        <p className="mb-3">© {new Date().getFullYear()} WebSypher. All rights reserved.</p>
        <div className="flex justify-center gap-4">
          <Twitter className="cursor-pointer hover:scale-110 transition" />
          <Linkedin className="cursor-pointer hover:scale-110 transition" />
        </div>
      </footer>
    </div>
  );
}
