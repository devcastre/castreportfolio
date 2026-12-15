import Image from "next/image";


export default function Skills() {
  return (
    <main className="flex flex-col items-center py-16 gap-8">
        <h1 className="my-16">SERVICES</h1>
        <div className="flex flex-wrap justify-center gap-6 2xs:gap-10 lg:gap-20">

            <div className="flex flex-col h-44 w-32 xs:h-52 xs:w-40 md:h-60 md:w-48 lg:h-75 lg:w-62 justify-center items-center gap-8 lg:gap-12 rounded-2xl bg-(--bg-color) shadow-[inset_-9px_9px_11px_var(--lo-edge),inset_9px_-9px_11px_var(--hi-edge)] animate-indent scroll-view">


                <Image
                    src='/images/Services/ui-ux.png'
                    alt='uiux'
                    width={100}  
                    height={100}
                    className="h-11 w-11 2xs:h-16 2xs:w-16 lg:h-25 lg:w-25"
                />   
                <h6 className="text-sm 2xs:text-lg lg:text-2xl">UI/UX DESIGN</h6>

            </div>

            <div className="flex flex-col h-44 w-32 xs:h-52 xs:w-40 md:h-60 md:w-48 lg:h-75 lg:w-62 justify-center items-center gap-8 lg:gap-12 rounded-2xl bg-(--bg-color) shadow-[inset_-9px_9px_11px_var(--lo-edge),inset_9px_-9px_11px_var(--hi-edge)] animate-indent scroll-view">

                <Image
                    src='/images/Services/drafting.png'
                    alt='drafting'
                    width={100}  
                    height={100}
                    className="h-11 w-11 2xs:h-16 2xs:w-16 lg:h-25 lg:w-25"
                /> 
                <h6 className="text-sm 2xs:text-lg lg:text-2xl">CAD DRAFTING</h6>

            </div>

            <div className="flex flex-col h-44 w-32 xs:h-52 xs:w-40 md:h-60 md:w-48 lg:h-75 lg:w-62 justify-center items-center gap-8 lg:gap-12 rounded-2xl bg-(--bg-color) shadow-[inset_-9px_9px_11px_var(--lo-edge),inset_9px_-9px_11px_var(--hi-edge)] animate-indent scroll-view">

                <Image
                    src='/images/Services/coding.png'
                    alt='coding'
                    width={100}  
                    height={100}
                    className="h-11 w-11 2xs:h-16 2xs:w-16 lg:h-25 lg:w-25"
                /> 
                <h6 className="text-sm 2xs:text-lg lg:text-2xl">WEB DESIGN</h6>

            </div>    

        </div>       
    </main>
  )
}
