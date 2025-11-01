"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"

export default function TextWave({ text }) {
  const textRef = useRef(null)

  useEffect(() => {
    if (!textRef.current) return

    const chars = textRef.current.querySelectorAll("span")

    gsap.fromTo(
      chars,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.05, 
        ease: "easeOut",
        duration:1,
      },
    )
  }, [text])

  return (
    <p
      ref={textRef}
      className="mt-0 max-w-2xl text-lg leading-relaxed"
    >
      {text.split("").map((char, i) => (
        <span
          key={i}
          className="inline-block"
          style={{ whiteSpace: char === " " ? "pre" : "normal" }}
        >
          {char}
        </span>
      ))}
    </p>
  )
}
