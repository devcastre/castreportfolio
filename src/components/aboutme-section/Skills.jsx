import Image from "next/image";


export default function Skills() {
  return (
    <main className="flex flex-col items-center">
        <h1 className="my-16">SERVICES</h1>
        <div className="grid grid-cols-3 gap-20">

            <div className="flex flex-col h-75 w-62 justify-center items-center gap-12 rounded-2xl bg-(--bg-color) shadow-[inset_-9px_9px_11px_var(--shadow-color),inset_9px_-9px_11px_var(--light-color)] animate-indent scroll-view">


                <Image
                    src='/images/Services/ui-ux.png'
                    alt='uiux'
                    width={100}  
                    height={100}
                />   
                <h6 className="text-2xl">UI/UX DESIGN</h6>

            </div>

            <div className="flex flex-col h-75 w-62 justify-center items-center gap-12 rounded-2xl bg-(--bg-color) shadow-[inset_-9px_9px_11px_var(--shadow-color),inset_9px_-9px_11px_var(--light-color)] animate-indent scroll-view">

                <Image
                    src='/images/Services/drafting.png'
                    alt='drafting'
                    width={100}  
                    height={100}
                /> 
                <h6 className="text-2xl">CAD DRAFTING</h6>

            </div>

            <div className="flex flex-col h-75 w-62 justify-center items-center gap-12 rounded-2xl bg-(--bg-color) shadow-[inset_-9px_9px_11px_var(--shadow-color),inset_9px_-9px_11px_var(--light-color)] animate-indent scroll-view">

                <Image
                    src='/images/Services/coding.png'
                    alt='coding'
                    width={100}  
                    height={100}
                /> 
                <h6 className="text-2xl">WEB DESIGN</h6>

            </div>    

        </div>       
    </main>
  )
}
