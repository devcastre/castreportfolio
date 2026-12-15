import ContactForm from '@/components/contactme-section/ContactForm'
import Image from "next/image";
import { socmed } from "@/data/socmed";

export default function ContactSection() {

  return (
    <section id="contact" data-section className="flex flex-col max-w-8xl min-h-screen items-center px-6 2xl:mx-80 xl:mx-40 md:mx-8 mx-0 py-16 gap-8">
      <h1 className='my-16'>GET IN TOUCH</h1>
      <div className='flex flex-col md:flex-row justify-between w-full'>
        <ContactForm />
        <div className="flex flex-col items-center justify-center gap-4 lg:gap-10 w-full">
            <span className='text-2xl font-semibold font-poppins'>Let's Work Together</span>
            <div className="flex flex-wrap md:flex-col lg:flex-row items-center justify-center gap-6 p-3 w-full">
              {socmed.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" title={s.label}>
                  <div className='bg-(--bg-color) p-4 rounded-full shadow-[inset_-2px_2px_0_var(--hi-edge),inset_2px_-2px_0_var(--lo-edge),-11px_11px_22px_var(--blur-dark),11px_-11px_22px_var(--blur-light)]'>
                    <Image
                      src={s.icon}
                      alt={s.name}
                      width={50}
                      height={50}
                      className=""
                    />
                  </div>  

                </a>
              ))}
            </div>            

        </div>        
      </div>
    </section>
  );
}
