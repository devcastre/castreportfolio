export interface TabItem {
  id: number;
  label: string;
  image: string;
  url?: string;
  tags: string[];
}

export const Figma: TabItem[] = [
  { id: 1, 
    label: "Piliko", 
    image: '/images/ProjectThumb/Piliko.png',
    url: 'https://www.figma.com/proto/D1VE3LkWBTYhR7VW1IC2Rw/personalProjects?page-id=8%3A438&node-id=1193-650&t=jUxjbt0HADs8zBJS-0&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1193%3A650',
    tags: ['Case Study', 'Redesign', 'Figma', 'Website', 'UI/UX'] 
  },
  { id: 2, 
    label: "Enki", 
    image: '/images/ProjectThumb/Enki.png',
    url: 'https://www.figma.com/proto/D1VE3LkWBTYhR7VW1IC2Rw/personalProjects?page-id=8%3A438&node-id=1229-1462&t=FZPEBgm3rTFk27BX-0&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1229%3A1462&show-proto-sidebar=1', 
    tags: ['Responsive', 'Figma', 'Construction Website', 'UI/UX'] 
  },
  { id: 3, 
    label: "CafeBara", 
    image: '/images/ProjectThumb/cafebara.jpg',
    url: 'https://www.figma.com/proto/D1VE3LkWBTYhR7VW1IC2Rw/personalProjects?page-id=8%3A438&node-id=1276-2137&t=FZPEBgm3rTFk27BX-0&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1276%3A2137', 
    tags: ['Mobile App', 'Figma', 'Order App', 'UI/UX'] 
  },
  { id: 4, 
    label: "Neoterra", 
    image: '/images/ProjectThumb/neoterra.jpg',
    url: 'https://www.figma.com/proto/D1VE3LkWBTYhR7VW1IC2Rw/personalProjects?page-id=8%3A438&node-id=1276-2129&t=FZPEBgm3rTFk27BX-0&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1276%3A2129', 
    tags: ['Mobile App', 'Figma', 'Real Estate', 'UI/UX'] 
  },
];

export const WebApp: TabItem[] = [
  { id: 1, 
    label: "Lawfulfill", 
    image: '/images/ProjectThumb/lawfulfill.jpg',
    url: 'https://lawfirm-next-project.vercel.app/', 
    tags: ['Booking Site', 'Bootstrap', 'Next JS'] 
  },
  { id: 2, 
    label: "Debt Tracker", 
    image: '/images/ProjectThumb/debttracker.jpg',
    url: 'https://debt-tracker-theta-weld.vercel.app/', 
    tags: ['Web App', 'SaaS', 'Next JS', 'Tailwind', 'Supabase'] 
  },
  { id: 3, 
    label: "Tuntun App", 
    image: '/images/ProjectThumb/tuntun.jpg',
    url: 'https://tuntun-beta.vercel.app/', 
    tags: ['Web App', 'Next JS', 'Tailwind', 'GIS'] 
  },
  { id: 4, 
    label: "ClearSpace", 
    image: '/images/ProjectThumb/ClearSpace.jpg',
    url: 'https://clearspace-5cd40f.webflow.io/', 
    tags: ['WebFlow', 'Landing Page', 'CMS', 'SEO Friendly'] 
  },  
];

export const AutoCad: TabItem[] = [
  { id: 1, 
    label: "Pandesalan", 
    image: '/images/ProjectThumb/Pandesalan.png', 
    tags: ['2D Floor Plan', 'Water-line Layout', 'Lightning/ Power Layout', '3D Model'] 
  },
  { id: 2, 
    label: "3D Lounge", 
    image: '/images/ProjectThumb/3Dlounge.png', 
    tags: ['Furnitures', '3D Model', 'AutoCAD'] 
  },
  { id: 3, 
    label: "Marine Vessels", 
    image: '/images/ProjectThumb/MarineVessels.png', 
    tags: ['Shell Expansion', 'Decks', 'Sea-chest', 'Structural Blueprint'] 
  },
];
