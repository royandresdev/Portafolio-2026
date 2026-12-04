import { Contact } from "@/components/contact";
import Footer from "@/components/footer";
import Header from "@/components/header";
import { Hero } from "@/components/hero";
import { Process } from "@/components/process";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#151515] font-dm-sans text-gray-5">
      <Header />
      <Hero />
      <Process />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </main>
  );
}
