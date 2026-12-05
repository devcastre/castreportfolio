import ContactForm from '@/components/contactme-section/ContactForm'
import Image from "next/image";
import { socmed } from "@/data/socmed";

export default function ContactSection() {

  return (
    <section id="contact" data-section className="flex flex-col max-w-8xl min-h-screen items-center px-6 2xl:mx-80 xl:mx-40 md:mx-8 mx-0">
      <h1 className='my-16'>GET IN TOUCH</h1>
      <div className='flex flex-row justify-between w-full'>
        <ContactForm />
        <div id="socmed" className="flex flex-row items-center justify-center w-full">
            {socmed.map((s) => (
              <a key={s.name} href={s.href} className="contact-me" target="_blank" rel="noopener noreferrer" title={s.label}>
                <Image src={s.icon} alt={s.name} width={32} height={32} />
              </a>
            ))}
        </div>        
      </div>
    </section>
  );
}
