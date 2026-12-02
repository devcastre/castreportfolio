

import Navbar from '@/components/Navbar'

import HeroSection from "@/components/hero-section/HeroSection"
import AboutSection from "@/components/aboutme-section/AboutSection"
import ProjectSection from "@/components/projects-section/ProjectSection"
import ContactSection from "@/components/contactme-section/ContactSection"

export default function Home() {
  return (
    <>
      <Navbar />

      <main className='bg-(--bg-color) flex flex-col xl:gap-46 lg:gap-38 sm:gap-30 gap-22'>
        <HeroSection />
        <AboutSection />
        <ProjectSection />
        <ContactSection />
      </main>
    </>
  );
}
