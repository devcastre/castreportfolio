
import ProjectTabs from "@/components/projects-section/ProjectTabs";


export default function ProjectSection() {

  return (
    <section id="projects" data-section className="flex flex-col max-w-8xl min-h-screen items-center bg-(--bg-color) px-6 py-16 2xl:mx-80 xl:mx-40 md:mx-8 mx-0 gap-8">
      <h1 className='my-16 text-(--text-color)'>PROJECTS</h1>
      <ProjectTabs/>
    </section>
  );
}
