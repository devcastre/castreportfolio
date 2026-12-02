
import SoftwareUI from '@/components/aboutme-section/SoftwareUI'
import {softwares} from '@/data/softwares/softwares'

export default function Tools() {
  return (
    <main className="flex flex-col items-center">
        <h1 className="my-16">SOFTWARES</h1>
        <div className="flex flex-wrap gap-12 justify-center max-w-228">
          {softwares.map((sw) => {
            return <SoftwareUI key={sw.name} software={sw} />;
          })}
        </div>       
    </main>
  )
}
