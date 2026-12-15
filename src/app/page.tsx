import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { Contact } from "@/components/sections/contact";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Process } from "@/components/sections/process";
import { Projects } from "@/components/sections/projects";
import { Solutions } from "@/components/sections/solutions";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative overflow-x-clip">
        <Hero />
        <Solutions />
        <Projects />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
