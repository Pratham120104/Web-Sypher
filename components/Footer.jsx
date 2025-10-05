import { Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-indigo-600 text-white py-6 text-center">
      <p className="mb-3">© {new Date().getFullYear()} WebSypher. All rights reserved.</p>
      <div className="flex justify-center gap-4">
        <Twitter className="cursor-pointer hover:scale-110 transition" />
        <Linkedin className="cursor-pointer hover:scale-110 transition" />
      </div>
    </footer>
  );
}
