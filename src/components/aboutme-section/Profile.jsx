'use client'

import PushButton from '@/components/PushButton'

export default function Profile() {
  return (
    <main className="flex flex-col items-center py-5">

        <h1 className="my-16">About Me</h1>
        <div className="h-fit w-full max-w-4xl bg-(--bg-color) rounded-2xl shadow-[-9px_9px_11px_var(--shadow-color),9px_-9px_11px_var(--light-color)] p-12 flex flex-col gap-12 animate-bulg scroll-view">

                <p className="text-base font-poppins indent-6 leading-[1.9]">Dedicated career shifter with a solid foundation in engineering and a strong passion for the tech industry. Continuously upskilling to stay current with emerging technologies, while expanding my expertise to contribute to innovative solutions. Eager to apply my analytical problem-solving skills, technical knowledge, and adaptability to diverse roles within the engineering and tech sectors.</p>
                
                
                <a href="/docs/resumerenato.pdf" download="Renato-resume.pdf">
                    <PushButton>
                      View Resume
                    </PushButton>
                </a>      
        </div>   

    </main>
  )
}
