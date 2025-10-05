import { Card } from "@/components/ui/card";

const testimonials = [
  { name: "Amit Sharma", text: "WebSypher transformed our online presence — highly recommended!" },
  { name: "Sophia Lee", text: "The team delivered a sleek, fast, and user-friendly site for us." },
  { name: "David Wilson", text: "Professional, innovative, and reliable service." },
];

export default function Testimonials() {
  return (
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
  );
}
