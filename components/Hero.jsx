import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-center p-6">
      <h1 className="text-5xl font-bold mb-4">WebSypher</h1>
      <p className="text-xl max-w-xl mb-6">
        Empowering your business with modern web solutions, design, and strategy.
      </p>
      <Button className="bg-white text-indigo-600 font-semibold rounded-2xl px-6 py-3 shadow-lg hover:scale-105 transition">
        Get Started
      </Button>
    </section>
  );
}
