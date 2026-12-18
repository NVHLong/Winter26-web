import * as React from "react"
import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { addPropertyControls, ControlType, RenderTarget } from "../lib/framer-shim"

const CHAPTERS = [
    { id: "sidekick", label: "Sidekick", roman: "I" },
    { id: "agentic", label: "Agentic", roman: "II" },
    { id: "online", label: "Online", roman: "III" },
    { id: "retail", label: "Retail", roman: "IV" },
    { id: "marketing", label: "Marketing", roman: "V" },
    { id: "checkout", label: "Checkout", roman: "VI" },
    { id: "operations", label: "Operations", roman: "VII" },
    { id: "shop-app", label: "Shop app", roman: "VIII" },
    { id: "b2b", label: "B2B", roman: "IX" },
    { id: "finance", label: "Finance", roman: "X" },
    { id: "shipping", label: "Shipping", roman: "XI" },
    { id: "developer", label: "Developer", roman: "XII" },
]

interface Props {
    dockScrollY: number
    lightStartY: number
    lightEndY: number
    agenticStartY: number
    onlineStartY: number
    effectTagRail?: string
    style?: React.CSSProperties
}

/**
 * Sticky Left Sidebar Rail (20%) — Tag: [FX-DOCKING-RAIL]
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight any
 */
export default function DockingSidebar(props: Props) {
    const {
        dockScrollY,
        lightStartY,
        lightEndY,
        agenticStartY,
        onlineStartY,
        effectTagRail = "[FX-DOCKING-RAIL]",
    } = props
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const [docked, setDocked] = useState(false)
    const [isLight, setIsLight] = useState(false)
    const [activeIdx, setActiveIdx] = useState(0)

    useEffect(() => {
        if (isCanvas || typeof window === "undefined") return
        const onScroll = () => {
            const y = window.scrollY
            const vh = window.innerHeight || 900
            setDocked(y >= dockScrollY)

            // 1. Live DOM theme inversion (probe lower-left sidebar region at 55% viewport height)
            const probeY = Math.round(vh * 0.55)
            const bands = Array.from(document.querySelectorAll<HTMLElement>("[data-nav-theme]"))
            let resolvedLight: boolean | null = null
            for (const el of bands) {
                const r = el.getBoundingClientRect()
                if (r.top <= probeY && r.bottom >= probeY) {
                    resolvedLight = el.getAttribute("data-nav-theme") === "light"
                }
            }
            if (resolvedLight !== null) {
                setIsLight(resolvedLight)
            } else {
                setIsLight(y >= lightStartY && y < lightEndY)
            }

            // 2. Live DOM active chapter highlight across ALL 12 chapters (I -> XII)
            const chapEls = Array.from(document.querySelectorAll<HTMLElement>("[data-chapter-id]"))
            const triggerY = Math.round(vh * 0.36)
            let foundId = "sidekick"
            for (const el of chapEls) {
                const r = el.getBoundingClientRect()
                if (r.top <= triggerY) {
                    const cid = el.getAttribute("data-chapter-id")
                    if (cid) foundId = cid
                }
            }
            const idx = CHAPTERS.findIndex((c) => c.id === foundId)
            setActiveIdx(idx >= 0 ? idx : 0)
        }
        let raf = 0
        const schedule = () => {
            if (raf) return
            raf = requestAnimationFrame(() => {
                raf = 0
                onScroll()
            })
        }
        onScroll()
        window.addEventListener("scroll", schedule, { passive: true })
        return () => {
            if (raf) cancelAnimationFrame(raf)
            window.removeEventListener("scroll", schedule)
        }
    }, [isCanvas, dockScrollY, lightStartY, lightEndY, agenticStartY, onlineStartY])

    const ink = isLight ? "#292919" : "#F7F7EE"
    const muted = isLight ? "#909083" : "rgba(247, 247, 238, 0.58)"

    return (
        <motion.aside
            data-fx-tag={effectTagRail}
            initial={false}
            animate={
                isCanvas
                    ? { opacity: 0.01, x: 0 }
                    : { opacity: docked ? 1 : 0, x: docked ? 0 : -20 }
            }
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{
                position: "relative",
                width: "100%",
                height: "100%",
                minHeight: 620,
                padding: "18px 20px 24px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                color: ink,
                pointerEvents: docked ? "auto" : "none",
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                transition: "color 300ms ease",
                ...(props.style as any),
            }}
        >
            <a
                href="#top"
                style={{
                    textDecoration: "none",
                    color: "inherit",
                    fontFamily: "'Instrument Serif', Georgia, serif",
                    fontSize: 28,
                    lineHeight: 0.92,
                    letterSpacing: "-0.02em",
                }}
            >
                The
                <br />
                Ren<em style={{ fontStyle: "italic" }}>ai</em>ssance
                <br />
                Edition
            </a>

            <div>
                <nav style={{ display: "flex", flexDirection: "column", gap: 4, marginBottom: 20 }}>
                    {CHAPTERS.map((ch, idx) => {
                        const active = idx === activeIdx
                        return (
                            <a
                                key={ch.id}
                                href={`#${ch.id}`}
                                style={{
                                    display: "flex",
                                    alignItems: "baseline",
                                    justifyContent: "space-between",
                                    gap: 8,
                                    textDecoration: "none",
                                    color: active ? ink : muted,
                                    fontSize: 13,
                                    fontWeight: 700,
                                    lineHeight: 1.25,
                                }}
                            >
                                <span>{ch.label}</span>
                                {active && (
                                    <span
                                        style={{
                                            flex: 1,
                                            borderBottom: `1px dotted ${ink}`,
                                            transform: "translateY(-3px)",
                                        }}
                                    />
                                )}
                                <span style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 12, fontWeight: 400 }}>
                                    {ch.roman}
                                </span>
                            </a>
                        )
                    })}
                </nav>
                <div style={{ display: "flex", flexDirection: "column", gap: 2, fontSize: 11, color: muted }}>
                    <span>© Editions 2D Clone</span>
                    <span>Terms of Service</span>
                    <span>Privacy Policy</span>
                </div>
            </div>
        </motion.aside>
    )
}

DockingSidebar.defaultProps = {
    dockScrollY: 1100,
    lightStartY: 2560,
    lightEndY: 4280,
    agenticStartY: 4280,
    onlineStartY: 5180,
    effectTagRail: "[FX-DOCKING-RAIL]",
}

addPropertyControls(DockingSidebar, {
    dockScrollY: { type: ControlType.Number, title: "Dock At Y", min: 100, max: 1200, step: 20, defaultValue: 1100 },
    lightStartY: { type: ControlType.Number, title: "Light Start Y", min: 400, max: 6000, step: 20, defaultValue: 2560 },
    lightEndY: { type: ControlType.Number, title: "Light End Y", min: 800, max: 12000, step: 20, defaultValue: 4280 },
    agenticStartY: { type: ControlType.Number, title: "Agentic Y", min: 1200, max: 12000, step: 20, defaultValue: 3460 },
    onlineStartY: { type: ControlType.Number, title: "Online Y", min: 2000, max: 16000, step: 20, defaultValue: 5180 },
    effectTagRail: { type: ControlType.String, title: "Tag: Rail FX", defaultValue: "[FX-DOCKING-RAIL]" },
})
