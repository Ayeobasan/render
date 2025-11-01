"use client"

import { createContext, useContext, useState, useEffect, useRef } from "react"
import gsap from "gsap"



const AppContext = createContext(undefined)

export const useAppContext = () => {
    const ctx = useContext(AppContext)
    if (!ctx) throw new Error("useAppContext must be used inside AppProvider")
    return ctx
}

export const AppProvider = ({ children }) => {
    const [lagosTime, setLagosTime] = useState("")
    const mainContentRef = useRef(null)
    const loadingOverlayRef = useRef(null)
    const renderTextRef = useRef(null)
    const timeRef = useRef(null)
    const descriptionRef = useRef(null)
    const projectCardsRef = useRef(null)

    useEffect(() => {
        const updateTime = () => {
            const now = new Date()
            const timeOnly = now.toLocaleString("en-US", {
                timeZone: "Africa/Lagos",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: false,
            })
            setLagosTime(`Lagos, Nigeria GMT+1 ${timeOnly}`)
        }

        updateTime()
        const interval = setInterval(updateTime, 1000)
        return () => clearInterval(interval)
    }, [])

    useEffect(() => {
        const loadingTl = gsap.timeline()

        // gsap.set(mainContentRef.current, { opacity: 0 })
        gsap.set(projectCardsRef.current?.children || [], {
            opacity: 0,
            x: 100,
            scale: 0.95,
        })
        loadingTl
            .to(loadingOverlayRef.current, {
                xPercent: -100,
                duration: 1.3,
                ease: "power3.out",
                delay: 1,
            })
            .from(renderTextRef.current, {
                xPercent: +100,
                duration: 1.3,
                ease: "power1.inOut",

            })
            .to(
                timeRef.current,
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: "power2.out",
                },
                "-=1.2",
            )
            .to(
                mainContentRef.current,
                {
                    opacity: 1,
                    duration: 0.3,
                    ease: "power2.out",
                },
                "-=0.8",
            )
            .to(
                descriptionRef.current,
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    ease: "power2.out",
                },
                "-=0.8",
            )
            .to(
                projectCardsRef.current?.children || [],
                {
                    opacity: 1,
                    x: 0,
                    scale: 1,
                    duration: 1.2,
                    stagger: 0.4,
                    ease: "power3.out",
                },
                "-=0.4",
            )
    }, [])

    return (
        <AppContext.Provider value={{ lagosTime, renderTextRef, projectCardsRef, mainContentRef, loadingOverlayRef }}>
            {children}
        </AppContext.Provider>
    )
}
