

import Navbar from '@/components/Navbar'

import HeroSection from "@/components/hero-section/HeroSection"
import AboutSection from "@/components/aboutme-section/AboutSection"
import ProjectSection from "@/components/projects-section/ProjectSection"
import ContactSection from "@/components/contactme-section/ContactSection"

export default function Home() {
  return (
    <>
      <Navbar />

      <main className='bg-(--bg-color) flex flex-col'>
        <HeroSection />
        <AboutSection />
        <ProjectSection />
        <ContactSection />
      </main>
    </>
  );
}
