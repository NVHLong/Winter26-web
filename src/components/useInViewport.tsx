import { useEffect, useState, RefObject } from "react"

/**
 * Lightweight IntersectionObserver hook to pause all off-screen 2.5D animations
 * and heavy scroll calculations for silky-smooth 60fps performance across 12 chapters.
 */
export function useInViewport(ref: RefObject<HTMLElement | null>, rootMargin = "240px"): boolean {
    const [inView, setInView] = useState(true)
    useEffect(() => {
        const el = ref.current
        if (!el || typeof IntersectionObserver === "undefined") return
        const io = new IntersectionObserver(
            (entries) => {
                const entry = entries[0]
                if (entry) setInView(entry.isIntersecting)
            },
            { rootMargin }
        )
        io.observe(el)
        return () => io.disconnect()
    }, [ref, rootMargin])
    return inView
}
