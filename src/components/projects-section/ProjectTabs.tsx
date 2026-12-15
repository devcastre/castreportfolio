'use client'

import { useState } from "react";
import { Figma, WebApp, AutoCad, TabItem } from "@/data/projects";
import TabButton from "@/components/projects-section/TabButton";
import Image from "next/image";
import Link from "next/link";
import TabIndicator from "./TabIndicator";

type TabKey = "Figma" | "WebApp" | "AutoCad";

const tabs: { key: TabKey; label: string; items: TabItem[] }[] = [
  { key: "Figma", label: "Figma", items: Figma },
  { key: "WebApp", label: "WebApp", items: WebApp },
  { key: "AutoCad", label: "AutoCad", items: AutoCad },
];


export default function ProjectTabs() {
    const [active, setActive] = useState<TabKey>("Figma");

  return (
    <div className="w-full bg-(--bg-color) flex flex-col gap-12 items-center">
      <div role="tablist" className="relative flex flex-row gap-8 p-2 bg-(--bg-color) rounded-full shadow-[inset_-2px_2px_0_var(--hi-edge),inset_1px_-1px_0_var(--lo-edge),-11px_11px_22px_var(--blur-dark),11px_-11px_22px_var(--blur-light)]">
        <div className="relative flex flex-row gap-0 md:gap-8 bg-(--bg-color)/25 rounded-full shadow-[inset_-3px_3px_2px_var(--lo-edge),inset_3px_-3px_2px_var(--hi-edge)]">
          <TabIndicator />
          {tabs.map((tab) => (
            <TabButton
              key={tab.key}
              label={tab.label}
              isActive={active === tab.key}
              onClick={() => setActive(tab.key)}
            />
          ))}
        </div>
      </div>

      <div role="tabpanel" className="p-6 bg-(--bg-color) flex justify-center items-center">
        {tabs
          .filter((tab) => tab.key === active)
          .map((tab) => (
            <ul key={tab.key} className="bg-(--bg-color) flex flex-wrap gap-12 justify-center">
              {tab.items.map((item) => (
                <li key={item.id} className="relative zoom-75 md:zoom-90 xl:zoom-100 w-96 h-fit rounded-3xl p-3 bg-(--bg-color) flex flex-col shadow-[inset_-2px_2px_0_var(--hi-edge),inset_1px_-1px_0_var(--lo-edge),-11px_11px_22px_var(--blur-dark),11px_-11px_22px_var(--blur-light)]">
                  {item.url ? (
                    <div className="relative group overflow-hidden rounded-[20px]">
                      <Image
                        src={item.image}
                        alt={item.label}
                        width={1280}
                        height={832}
                        sizes="(max-width: 768px) 100vw, 320px"
                        className="w-full h-full rounded-[20px] transition-transform duration-500 group-hover:scale-105"
                      />

                      <div className="absolute inset-0 flex items-end p-4 text-white text-lg font-poppins font-semibold rounded-[20px] bg-[linear-gradient(to_top,rgba(0,0,0,0.9),rgba(0,0,0,0.2),transparent)] transition-opacity duration-300 group-hover:opacity-0">
                        {item.label}
                      </div>


                      <div className="absolute inset-0 flex flex-col justify-between p-5 rounded-[20px] bg-black/85 text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
                        <div>
                          <h3 className="text-xl font-semibold font-poppins">
                            {item.label}
                          </h3>

                          
                          <div className="flex flex-wrap gap-2 mt-4">
                            {item.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-3 py-1 text-xs rounded-full bg-white/15 border border-white/20"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>                        
                        <div>
                          <Link
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white text-black text-sm font-semibold hover:bg-white/80 transition-colors"
                          >
                            Visit Website
                            <span>↗</span>
                          </Link>
                        </div>

                      </div>
                    </div>
                  ) : (
                    <div className="relative group overflow-hidden rounded-[20px]">
                      <Image
                        src={item.image}
                        alt={item.label}
                        width={1280}
                        height={832}
                        sizes="(max-width: 768px) 100vw, 320px"
                        className="w-full h-full rounded-[20px] transition-transform duration-500 group-hover:scale-105"
                      />

                      <div className="absolute inset-0 flex items-end p-4 text-white text-lg font-poppins font-semibold rounded-[20px] bg-[linear-gradient(to_top,rgba(0,0,0,0.8),rgba(0,0,0,0.2),transparent)] transition-opacity duration-300 group-hover:opacity-0">
                        {item.label}
                      </div>


                      <div className="absolute inset-0 flex flex-col justify-between p-5 rounded-[20px] bg-black/85 text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
                        <div>
                          <h3 className="text-xl font-semibold font-poppins">
                            {item.label}
                          </h3>

                          
                          <div className="flex flex-wrap gap-2 mt-4">
                            {item.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-3 py-1 text-xs rounded-full bg-white/15 border border-white/20"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>                        
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          ))}
      </div>
    </div>
  );
}
