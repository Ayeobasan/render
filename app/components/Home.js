"use client"

import Image from "next/image"
import { useAppContext } from "./AppProvider"
import ProjectCard from "./ProjectCard"
import TextWave from "./TextWave"

export default function HomeContent() {
    const { lagosTime, mainContentRef, projectCardsRef, renderTextRef, loadingOverlayRef } = useAppContext()

    const projects = [
        { title: "The Crib", year: 2025, image: "/images/the-crib-interior.png", alt: "The Crib interior" },
        { title: "Urban Loft", year: 2025, image: "/images/the-crib-interior.png", alt: "Urban Loft interior" },
        { title: "Minimalist Studio", year: 2025, image: "/images/the-crib-interior.png", alt: "Minimalist Studio interior" },
    ]

    return (
        <div className="min-h-screen bg-black text-white relative">
            <div
                ref={loadingOverlayRef}
                className="fixed inset-0 z-50 flex items-center justify-center"
                style={{ backgroundColor: "#E42626" }}
            >
                <Image src="/images/favicon.ico" alt="Logo Text" width={150} height={150} />
            </div>

            {/* Main Content */}
            <div ref={mainContentRef} className="relative z-10">
                <div className="min-h-screen bg-[#000000] text-[#ffffff]">
                    <header>
                        <div ref={renderTextRef} className="inset-0 overflow-hidden">
                            <div className="opacity-80 leading-none tracking-tight select-none pointer-events-none whitespace-nowrap">
                                <Image src="/images/render.png" alt="3D Text" width={800} height={400} className="w-full h-auto sm:h-[150px]" />
                            </div>
                        </div>

                        <div className="max-w-[100rem] m-auto px-4 py-6">
                            <div className="flex justify-between items-start">
                                <div className="text-[#bbbbbd] text-sm font-mono">{lagosTime}</div>
                                <nav className="flex gap-8">
                                    <a href="#" className="underline hover:text-[#bbbbbd]">Works</a>
                                    <a href="#" className="underline hover:text-[#bbbbbd]">Contact Us</a>
                                </nav>
                            </div>
                            <div className="mt-4">
                                <TextWave text="Creating innovative digital products and 3D designs that bring ideas to life." />
                                <TextWave text="Our focus is on quality,creativity, and delivering exceptional experiences." />
                            </div>

                        </div>
                    </header>

                    {/* Projects */}
                    <main className="mt-[4rem] pl-4 py-10">
                        <div ref={projectCardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 max-w-[100rem] mx-auto">
                            {projects.map((project, index) => (
                                <ProjectCard key={index} {...project} />
                            ))}
                        </div>
                    </main>
                </div>
            </div>
        </div>
    )
}
