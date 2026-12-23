import AnimationLayout from "@/components/Layout/AnimationLayout";
import SnowfallSections from "@/components/Layout/SnowfallSections";
import About from "@/sections/About/About";
import Contact from "@/sections/Contact/Contact";
import Experience from "@/sections/Experience/Experience";
import Footer from "@/sections/Footer/Footer";
import Hero from "@/sections/Hero/Hero";
import Info from "@/sections/Info/Info";
import Projects from "@/sections/Projects/Projects";
import Skills from "@/sections/Skills/Skills";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Omar Portfolio",
  description: "Welcome to my Portfolio",
  icons: "/assets/code-xml.svg",
};

export default function Home() {
  return (
    <AnimationLayout>
      <Hero />
      <SnowfallSections>
          <About />
          <Info />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
          <Footer />
      </SnowfallSections>
    </AnimationLayout>
  );
}
