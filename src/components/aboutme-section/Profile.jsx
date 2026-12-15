'use client'

import PushButton from '@/components/PushButton'

export default function Profile() {
  return (
    <main className="flex flex-col items-center py-16 gap-8">

        <h1 className="my-16">About Me</h1>
        <div className="h-fit w-full max-w-4xl p-6 md:p-12 flex flex-col items-center md:items-start gap-6 md:gap-12 animate-bulg scroll-view bg-(--bg-color) rounded-2xl shadow-[inset_-2px_2px_0_var(--hi-edge),inset_2px_-2px_0_var(--lo-edge),-11px_11px_22px_var(--blur-dark),11px_-11px_22px_var(--blur-light)]">

                <p className="text-sm md:text-base font-poppins indent-6 leading-[1.9] text-justify md:text-left">Dedicated career shifter with a solid foundation in engineering and a strong passion for the tech industry. Continuously upskilling to stay current with emerging technologies, while expanding my expertise to contribute to innovative solutions. Eager to apply my analytical problem-solving skills, technical knowledge, and adaptability to diverse roles within the engineering and tech sectors.</p>
                
                
                <a href="/docs/resumerenato.pdf" download="Renato-resume.pdf">
                    <PushButton>
                      View Resume
                    </PushButton>
                </a>      
        </div>   

    </main>
  )
}
