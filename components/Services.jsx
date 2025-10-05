import { Card, CardContent } from "@/components/ui/card";

const services = [
  { title: "Web Development", desc: "Custom websites tailored for your business." },
  { title: "UI/UX Design", desc: "Modern, user-friendly design for all platforms." },
  { title: "SEO Optimization", desc: "Rank higher and grow your online visibility." },
  { title: "Cloud Solutions", desc: "Scalable cloud-based integrations." },
];

export default function Services() {
  return (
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
  );
}
