

import Maskmodel from "./Maskmodel";

export default function HeroSection() {

  return (
    <section id="home" data-section className="flex flex-row max-w-8xl min-h-screen items-center px-6 text-(--text-color)  2xl:mx-80 xl:mx-40 md:mx-8 mx-0">
        <div className="w-full flex flex-col items-center md:items-start mt-36 md:mt-0">
            <h1 className="text-sm 2xs:text-base mb-0">Hello I'm</h1>
            <div className="text-3xl 2xs:text-4xl lg:text-5xl flex flex-row gap-8">
                <span><span className="text-(--secondary-color)">CAST</span>ILLO</span>
                <span><span className="text-(--secondary-color)">RE</span>NATO </span>            
            </div>
            <p className="text-sm 2xs:text-base">Web Designer / CAD Drafter</p>
        </div>
        <Maskmodel />
    </section>
  );
}
