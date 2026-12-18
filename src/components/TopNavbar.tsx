import * as React from "react"
import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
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

const EDITIONS = [
    { label: "Fall ’26", theme: "Exponential" },
    { label: "Spring ’26", theme: "Everywhere" },
    { label: "Winter ’26", theme: "Renaissance", active: true },
    { label: "Summer ’25", theme: "Horizons" },
]

interface Props {
    brandTitle: string
    editionTag: string
    ctaLabel: string
    lightStartY: number
    lightEndY: number
    effectTagNav?: string
    style?: React.CSSProperties
}

/**
 * Scroll-reactive Top Navbar (50px) — Tag: [FX-SCROLL-THEME-NAV]
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight fixed
 */
export default function TopNavbar(props: Props) {
    const { brandTitle, editionTag, ctaLabel, lightStartY, lightEndY, effectTagNav = "[FX-SCROLL-THEME-NAV]" } = props
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const [editionsOpen, setEditionsOpen] = useState(false)
    const [searchOpen, setSearchOpen] = useState(false)
    const [query, setQuery] = useState("")
    const [isLight, setIsLight] = useState(false)
    const [isCompact, setIsCompact] = useState(false)

    useEffect(() => {
        if (typeof window === "undefined") return
        const checkWidth = () => setIsCompact(window.innerWidth < 820)
        checkWidth()
        window.addEventListener("resize", checkWidth)
        return () => window.removeEventListener("resize", checkWidth)
    }, [])

    useEffect(() => {
        if (isCanvas || typeof window === "undefined") return
        const onScroll = () => {
            const probeY = 26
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
                const y = window.scrollY
                setIsLight(y >= lightStartY && y < lightEndY)
            }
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
    }, [isCanvas, lightStartY, lightEndY])

    const ink = isLight ? "#292919" : "#F7F7EE"
    const filtered = CHAPTERS.filter((c) => c.label.toLowerCase().includes(query.trim().toLowerCase()))

    return (
        <motion.header
            data-fx-tag={effectTagNav}
            initial={isCanvas ? false : { opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={{
                position: "relative",
                width: "100%",
                height: "100%",
                minHeight: 50,
                padding: "0 20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                color: ink,
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                transition: "color 300ms ease",
                ...(props.style as any),
            }}
        >
            <div style={{ display: "flex", alignItems: "center", gap: isCompact ? 14 : 26 }}>
                <a
                    href="#top"
                    style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        color: "inherit",
                        textDecoration: "none",
                        fontSize: 13,
                        fontWeight: 700,
                        letterSpacing: "-0.01em",
                    }}
                >
                    <svg width="16" height="18" viewBox="0 0 18 20" fill="none">
                        <path
                            d="M14.8 4.2C14.7 4.1 14.6 4 14.4 4H12.9C12.7 2.2 11.4 1 9.6 1C8.8 1 8.1 1.3 7.6 1.8C7 1.3 6.3 1 5.6 1C3.8 1 2.5 2.3 2.3 4H1.4C1.2 4 1.1 4.1 1 4.3L0.1 17.7C0.1 18.4 0.6 19 1.3 19H16.5C17.2 19 17.8 18.4 17.7 17.7L14.8 4.2Z"
                            fill="currentColor"
                        />
                    </svg>
                    <span>{brandTitle}</span>
                    {!isCompact && <span style={{ opacity: 0.6, fontWeight: 500 }}>{editionTag}</span>}
                </a>

                {!isCompact && (
                    <div style={{ position: "relative" }}>
                        <button
                            type="button"
                            onClick={() => {
                                setEditionsOpen((v) => !v)
                                setSearchOpen(false)
                            }}
                            style={{
                                background: "transparent",
                                border: "none",
                                color: "inherit",
                                font: "inherit",
                                fontSize: 13,
                                fontWeight: 600,
                                cursor: "pointer",
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 4,
                            }}
                        >
                            <span>Editions</span>
                            <span style={{ fontSize: 10, opacity: 0.7 }}>▾</span>
                        </button>
                        <AnimatePresence>
                            {editionsOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 4 }}
                                    style={{
                                        position: "absolute",
                                        top: 36,
                                        left: 0,
                                        width: 240,
                                        backgroundColor: "rgba(255,255,255,0.97)",
                                        backdropFilter: "blur(12px)",
                                        color: "#292919",
                                        border: "1px solid #DCDCD0",
                                        boxShadow: "0 18px 42px rgba(0,0,0,0.28)",
                                        padding: 8,
                                    }}
                                >
                                    {EDITIONS.map((ed) => (
                                        <div
                                            key={ed.label}
                                            style={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                padding: "8px 10px",
                                                fontSize: 13,
                                                fontWeight: ed.active ? 700 : 500,
                                                backgroundColor: ed.active ? "#F7F7EE" : "transparent",
                                            }}
                                        >
                                            <span>{ed.label}</span>
                                            <span style={{ color: "#909083" }}>{ed.theme}</span>
                                        </div>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                )}

                {!isCompact && (
                    <div style={{ position: "relative" }}>
                        <button
                            type="button"
                            onClick={() => {
                                setSearchOpen((v) => !v)
                                setEditionsOpen(false)
                            }}
                            style={{
                                background: "transparent",
                                border: "none",
                                color: "inherit",
                                font: "inherit",
                                fontSize: 13,
                                fontWeight: 600,
                                cursor: "pointer",
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 6,
                            }}
                        >
                            <span>Search</span>
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                                <circle cx="11" cy="11" r="7" />
                                <path d="M20 20L16.65 16.65" />
                            </svg>
                        </button>
                        <AnimatePresence>
                            {searchOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 4 }}
                                    style={{
                                        position: "absolute",
                                        top: 36,
                                        left: -20,
                                        width: 420,
                                        backgroundColor: "#FFFFFF",
                                        color: "#292919",
                                        border: "1px solid #DCDCD0",
                                        boxShadow: "0 20px 46px rgba(0,0,0,0.3)",
                                    }}
                                >
                                    <div style={{ display: "flex", alignItems: "center", padding: "10px 14px", borderBottom: "1px solid #DCDCD0" }}>
                                        <input
                                            type="search"
                                            autoFocus
                                            placeholder="Search 150+ updates..."
                                            value={query}
                                            onChange={(e) => setQuery(e.target.value)}
                                            style={{ flex: 1, border: "none", outline: "none", fontSize: 14, fontWeight: 600, color: "#292919" }}
                                        />
                                    </div>
                                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1.25fr", gap: 14, padding: 14 }}>
                                        <div>
                                            <div style={{ fontSize: 10, fontWeight: 700, color: "#909083", marginBottom: 8 }}>SUGGESTIONS</div>
                                            {["Sidekick Pulse", "Skills Constellation", "Agentic Storefronts"].map((s) => (
                                                <div key={s} onClick={() => setQuery(s)} style={{ fontSize: 13, fontWeight: 600, padding: "4px 0", cursor: "pointer" }}>
                                                    {s}
                                                </div>
                                            ))}
                                        </div>
                                        <div style={{ borderLeft: "1px solid #DCDCD0", paddingLeft: 14 }}>
                                            <div style={{ fontSize: 10, fontWeight: 700, color: "#909083", marginBottom: 8 }}>CHAPTERS</div>
                                            {filtered.slice(0, 6).map((ch) => (
                                                <a
                                                    key={ch.id}
                                                    href={`#${ch.id}`}
                                                    onClick={() => setSearchOpen(false)}
                                                    style={{ display: "flex", justifyContent: "space-between", fontSize: 13, fontWeight: 700, color: "#292919", textDecoration: "none", padding: "4px 0" }}
                                                >
                                                    <span>{ch.label}</span>
                                                    <span style={{ color: "#909083" }}>{ch.roman}</span>
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                )}
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                {!isCompact && (
                    <a href="#sidekick" style={{ color: "inherit", textDecoration: "none", fontSize: 13, fontWeight: 600 }}>
                        Shopify.com
                    </a>
                )}
                <a
                    href="#agentic"
                    style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        height: 34,
                        padding: "0 14px",
                        borderRadius: 9999,
                        backgroundColor: isLight ? "#000000" : "#FFFFFF",
                        color: isLight ? "#F7F7EE" : "#000000",
                        fontSize: 13,
                        fontWeight: 700,
                        textDecoration: "none",
                        transition: "background-color 300ms ease, color 300ms ease",
                    }}
                >
                    {ctaLabel}
                </a>
            </div>
        </motion.header>
    )
}

TopNavbar.defaultProps = {
    brandTitle: "Shopify Editions",
    editionTag: "Winter ’26",
    ctaLabel: "Start for free",
    lightStartY: 2560,
    lightEndY: 4280,
    effectTagNav: "[FX-SCROLL-THEME-NAV]",
}

addPropertyControls(TopNavbar, {
    brandTitle: { type: ControlType.String, title: "Brand", defaultValue: "Shopify Editions" },
    editionTag: { type: ControlType.String, title: "Edition", defaultValue: "Winter ’26" },
    ctaLabel: { type: ControlType.String, title: "CTA", defaultValue: "Start for free" },
    lightStartY: { type: ControlType.Number, title: "Light Start Y", min: 400, max: 6000, step: 20, defaultValue: 2560 },
    lightEndY: { type: ControlType.Number, title: "Light End Y", min: 800, max: 12000, step: 20, defaultValue: 4280 },
    effectTagNav: { type: ControlType.String, title: "Tag: Nav FX", defaultValue: "[FX-SCROLL-THEME-NAV]" },
})
