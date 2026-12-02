
import Profile from '@/components/aboutme-section/Profile'
import Skills from '@/components/aboutme-section/Skills'
import Tools from '@/components/aboutme-section/Tools'

export default function AboutSection() {

  return (
    <section id="about" data-section className="flex flex-col max-w-8xl min-h-screen items-center px-6 text-(--text-color)  2xl:mx-80 xl:mx-40 md:mx-8 mx-0 xl:gap-46 lg:gap-38 sm:gap-30 gap-22">

      <Profile />
      <Skills />
      <Tools />

    </section>
  );
}
