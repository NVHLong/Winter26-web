import * as React from "react"
import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { addPropertyControls, ControlType, RenderTarget } from "../lib/framer-shim"
import { useInViewport } from "./useInViewport.tsx"

const POS_STEPS = [
    {
        num: "01",
        title: "Not your standard hub",
        subtitle: "Zero clutter countertop architecture",
        desc: "A machined aluminum core connects barcode scanners, cash drawers, and receipt printers through one hidden cable path.",
        specs: ["Machined anodized chassis", "Hidden under-counter routing", "4x USB-A + 2x USB-C data"],
        highlight: "core",
        zoomOrigin: "26% 52%",
        zoomScale: 1.06,
    },
    {
        num: "02",
        title: "Single-cable power & Gigabit",
        subtitle: "Always-online store reliability",
        desc: "Wired Ethernet failover keeps checkout instantaneous even when pop-up Wi-Fi drops, while delivering 65W pass-through charging.",
        specs: ["Gigabit RJ45 wired failover", "65W USB-C Power Delivery", "Local offline order queue"],
        highlight: "ports",
        zoomOrigin: "74% 52%",
        zoomScale: 1.12,
    },
    {
        num: "03",
        title: "Instant Tap-to-Pay counter",
        subtitle: "Sub-second NFC & Shop Pay",
        desc: "Pair customer profiles, loyalty points, and endless-aisle shipping directly at the register without breaking conversation.",
        specs: ["NFC Tap to Pay on iPhone/Android", "Unified omnichannel cart", "18+ global retail markets"],
        highlight: "tap",
        zoomOrigin: "50% 50%",
        zoomScale: 1.16,
    },
]

const RETAIL_DIR = [
    { title: "Endless aisle split-cart", desc: "Check out in-store items and ship out-of-stock sizes home in one payment." },
    { title: "POS offline resilience", desc: "Keep ringing up sales during Wi-Fi outages with encrypted local queueing." },
    { title: "Hardware fleet diagnostics", desc: "Monitor terminal battery, firmware, and paper levels across every flagship." },
    { title: "Custom printed & digital receipts", desc: "Match receipt typography and QR promos directly to your storefront theme." },
]

interface Props {
    retailImage?: string
    oilSilkTexture?: string
    chapterTitle: string
    leadText: string
    imageTagRetail?: string
    effectTagScrolly?: string
    effectTagSchematic?: string
    enableMotion: boolean
    style?: React.CSSProperties
}

/**
 * Chapter IV (#retail) v2 — Scroll-Driven POS Hub Scrollytelling + Zooming 2D Hardware Schematic + Oil-Silk Retail Cards
 * Tags: [IMG-RETAIL-BG], [FX-RETAIL-SCROLLYTELLING], [FX-POS-SCHEMATIC]
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight fixed
 */
export default function RetailScrollytellingStage(props: Props) {
    const {
        retailImage,
        oilSilkTexture,
        chapterTitle,
        leadText,
        imageTagRetail = "[IMG-RETAIL-BG]",
        effectTagScrolly = "[FX-RETAIL-SCROLLYTELLING]",
        effectTagSchematic = "[FX-POS-SCHEMATIC]",
        enableMotion,
    } = props

    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const rootRef = useRef<HTMLDivElement>(null)
    const scrollyRef = useRef<HTMLDivElement>(null)
    const galleryPinRef = useRef<HTMLDivElement>(null)
    const bgRef = useRef<HTMLDivElement>(null)
    const fgDovesRef = useRef<HTMLDivElement>(null)
    const inView = useInViewport(rootRef, "260px")
    const [activeStep, setActiveStep] = useState(0)
    const [scrollPct, setScrollPct] = useState(0.18)
    const [manualLock, setManualLock] = useState(false)
    const [isCompact, setIsCompact] = useState(false)

    useEffect(() => {
        const check = () => {
            const w = rootRef.current?.offsetWidth || (typeof window !== "undefined" ? window.innerWidth : 1200)
            setIsCompact(w < 760)
        }
        check()
        if (typeof window !== "undefined") {
            window.addEventListener("resize", check)
            return () => window.removeEventListener("resize", check)
        }
    }, [])

    // Scroll-linked scrollytelling progression across 3 POS Hub stages
    useEffect(() => {
        if (isCanvas || !enableMotion || typeof window === "undefined") return
        const onScroll = () => {
            if (!scrollyRef.current || manualLock) return
            const rect = scrollyRef.current.getBoundingClientRect()
            const vh = window.innerHeight || 900
            const p = Math.min(Math.max((vh * 0.65 - rect.top) / (rect.height * 0.85), 0), 1)
            setScrollPct(p)
            if (p < 0.34) setActiveStep(0)
            else if (p < 0.68) setActiveStep(1)
            else setActiveStep(2)

            // Keep Retail Dark Gallery pinned behind rising Part B (#F7F7EE Parchment) so paper physically wipes UP OVER Retail!
            const pinEl = galleryPinRef.current
            if (pinEl) {
                if (rect.bottom < vh) {
                    const exitDist = Math.min(Math.max(vh - rect.bottom, 0), rect.height + 120)
                    pinEl.style.transform = "translate3d(0," + exitDist.toFixed(1) + "px,0)"
                    pinEl.style.visibility = rect.bottom < -160 ? "hidden" : "visible"
                } else {
                    pinEl.style.transform = "translate3d(0,0,0)"
                    pinEl.style.visibility = "visible"
                }
            }
        }
        let scrollRaf = 0
        const scheduleScroll = () => {
            if (!scrollRaf) {
                scrollRaf = requestAnimationFrame(() => {
                    scrollRaf = 0
                    onScroll()
                })
            }
        }
        onScroll()
        window.addEventListener("scroll", scheduleScroll, { passive: true })
        return () => {
            if (scrollRaf) cancelAnimationFrame(scrollRaf)
            window.removeEventListener("scroll", scheduleScroll)
        }
    }, [isCanvas, enableMotion, manualLock])

    const animateOn = enableMotion && !isCanvas && inView
    const step = POS_STEPS[activeStep] || POS_STEPS[0]
    const firstChar = leadText ? leadText.charAt(0) : "U"
    const restText = leadText ? leadText.slice(1) : ""

    return (
        <div
            ref={rootRef}
            id="retail"
            data-chapter-id="retail"
            style={{
                position: "relative",
                width: "100%",
                height: "100%",
                backgroundColor: "#0D1E1C",
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                overflow: "visible",
                ...props.style,
            }}
        >
            {/* PART A: DARK TEAL RENAISSANCE GALLERY + SCROLL-DRIVEN POS HUB */}
            <div
                ref={scrollyRef}
                data-nav-theme="dark"
                onMouseMove={(e) => {
                    if (!animateOn || !bgRef.current) return
                    const r = e.currentTarget.getBoundingClientRect()
                    const mx = (e.clientX - r.left) / r.width - 0.5
                    const my = (e.clientY - r.top) / r.height - 0.5
                    bgRef.current.style.transform = "translate3d(" + (-mx * 12).toFixed(1) + "px," + (-my * 8).toFixed(1) + "px,0) scale(1.03)"
                    if (fgDovesRef.current) fgDovesRef.current.style.transform = "translate3d(" + (mx * 24).toFixed(1) + "px," + (my * 14).toFixed(1) + "px,0)"
                }}
                style={{
                    position: "relative",
                    zIndex: 1,
                    overflow: "visible",
                }}
            >
                <div
                    ref={galleryPinRef}
                    style={{
                        position: "relative",
                        padding: isCompact ? "56px 20px 118px 20px" : "80px 48px 132px 268px",
                        color: "#F7F7EE",
                        overflow: "hidden",
                    }}
                >
                <div
                    ref={bgRef}
                    style={{ position: "absolute", inset: "-3%", transform: "scale(1.03)", transition: "transform 220ms ease-out" }}
                >
                    <img decoding="async"
                        src={retailImage}
                        alt="Renaissance teal damask gallery with framed skateboards and POS stand"
                        data-img-tag={imageTagRetail}
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            objectPosition: isCompact ? "68% 48%" : "70% 45%",
                            display: "block",
                        }}
                    />
                    <div
                        style={{
                            position: "absolute",
                            inset: 0,
                            background: activeStep >= 1
                                ? "radial-gradient(circle at 74% 38%, rgba(28, 52, 92, 0.42) 0%, rgba(10,24,22,0.82) 56%, rgba(10,24,22,0.92) 100%)"
                                : "linear-gradient(90deg, rgba(10,24,22,0.88) 0%, rgba(10,24,22,0.6) 54%, rgba(10,24,22,0.32) 100%)",
                            transition: "background 500ms ease",
                        }}
                    />
                    {/* [FX-RETAIL-SPOTLIGHT] Sweeping warm museum gallery spotlight across the 3 framed skateboards */}
                    <motion.div
                        data-fx-tag="[FX-RETAIL-SPOTLIGHT]"
                        animate={animateOn ? { x: ["-16%", "22%", "-16%"], opacity: [0.16, 0.38, 0.16] } : { opacity: 0.2 }}
                        transition={{ duration: 9.2, repeat: Infinity, ease: "easeInOut" }}
                        style={{
                            position: "absolute",
                            top: "-8%",
                            left: "34%",
                            width: "46%",
                            height: "116%",
                            background: "linear-gradient(115deg, rgba(255,232,178,0) 18%, rgba(255,226,164,0.24) 50%, rgba(255,226,164,0) 82%)",
                            mixBlendMode: "screen",
                            pointerEvents: "none",
                        }}
                    />
                </div>

                {/* [FX-RETAIL-DOVES] Multi-depth foreground Renaissance white doves with stronger mouse parallax */}
                <div
                    ref={fgDovesRef}
                    data-fx-tag="[FX-RETAIL-DOVES]"
                    style={{
                        position: "absolute",
                        inset: 0,
                        zIndex: 3,
                        opacity: activeStep >= 1 ? 0.92 : 0.42,
                        transition: "opacity 500ms ease, transform 220ms ease-out",
                        pointerEvents: "none",
                    }}
                >
                    {[
                        { x: "58%", y: "12%", s: 1.18, d: 0 },
                        { x: "75%", y: "22%", s: 0.92, d: 1.0 },
                        { x: "86%", y: "9%", s: 0.74, d: 1.9 },
                        { x: "66%", y: "31%", s: 0.64, d: 2.6 },
                    ].map((dove, i) => (
                        <motion.svg
                            key={i}
                            viewBox="0 0 64 36"
                            animate={animateOn ? { x: [0, 22, -8, 0], y: [0, -12, 5, 0], rotate: [-4, 5, -4] } : undefined}
                            transition={{ duration: 5.8 + i * 1.0, delay: dove.d, repeat: Infinity, ease: "easeInOut" }}
                            style={{ position: "absolute", left: dove.x, top: dove.y, width: 48 * dove.s, height: 28 * dove.s, filter: "drop-shadow(0 6px 14px rgba(255,255,255,0.32))" }}
                        >
                            <path d="M4 22 C 16 4, 28 8, 33 18 C 40 6, 52 4, 60 16 C 48 16, 40 22, 33 27 C 24 22, 16 20, 4 22 Z" fill="rgba(247,247,238,0.94)" />
                        </motion.svg>
                    ))}
                </div>

                <div style={{ position: "relative", zIndex: 4, maxWidth: 960 }}>
                    <h2 style={{ margin: 0, fontSize: isCompact ? 68 : "clamp(72px, 9.5vw, 152px)", fontWeight: 700, lineHeight: 0.9, letterSpacing: "-0.03em", color: "#F7F7EE" }}>
                        {chapterTitle}
                    </h2>

                    <p
                        style={{
                            marginTop: isCompact ? 20 : 32,
                            marginBottom: 38,
                            maxWidth: 620,
                            fontFamily: "'Instrument Serif', Georgia, serif",
                            fontSize: isCompact ? 26 : "clamp(28px, 2.2vw + 14px, 44px)",
                            lineHeight: 1.02,
                            letterSpacing: "-0.03em",
                            color: "#F7F7EE",
                        }}
                    >
                        <span
                            style={{
                                fontFamily: "'Imperial Script', Georgia, serif",
                                fontSize: isCompact ? 60 : "clamp(78px, 2.5vw + 54px, 98px)",
                                lineHeight: 0.72,
                                float: "left",
                                paddingTop: isCompact ? 2 : 4,
                                paddingRight: 12,
                                marginBottom: 4,
                                color: "#F7F7EE",
                            }}
                        >
                            {firstChar}
                        </span>
                        {restText}
                    </p>

                    {/* Scroll Progress Bar for Hardware Scrollytelling */}
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                        <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", color: "#FFD56B" }}>
                            SCROLL-SYNCED HARDWARE TOUR · {step.num}/03
                        </span>
                        <div style={{ flex: 1, maxWidth: 220, height: 3, backgroundColor: "rgba(247,247,238,0.18)", overflow: "hidden" }}>
                            <motion.div
                                animate={{ width: `${Math.round(((activeStep + 1) / 3) * 100)}%` }}
                                transition={{ type: "spring", stiffness: 200, damping: 24 }}
                                style={{ height: "100%", backgroundColor: "#FF2A85" }}
                            />
                        </div>
                    </div>

                    <div
                        data-fx-tag={effectTagScrolly}
                        style={{ display: "grid", gridTemplateColumns: isCompact ? "1fr" : "1fr 1fr", gap: 20, alignItems: "stretch" }}
                    >
                        {/* Left Stepper */}
                        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                            {POS_STEPS.map((st, idx) => {
                                const active = idx === activeStep
                                return (
                                    <button
                                        key={st.num}
                                        type="button"
                                        onClick={() => {
                                            setManualLock(true)
                                            setActiveStep(idx)
                                        }}
                                        style={{
                                            textAlign: "left",
                                            padding: "16px 18px",
                                            backgroundColor: active ? "rgba(247, 247, 238, 0.16)" : "rgba(10, 20, 19, 0.56)",
                                            border: `1px solid ${active ? "#F7F7EE" : "rgba(247, 247, 238, 0.18)"}`,
                                            color: "#F7F7EE",
                                            cursor: "pointer",
                                            transition: "all 220ms ease",
                                        }}
                                    >
                                        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", color: active ? "#FFD56B" : "rgba(247,247,238,0.55)" }}>
                                            STEP {st.num} · SHOPIFY POS HUB
                                        </div>
                                        <div style={{ fontSize: 17, fontWeight: 700, marginTop: 4 }}>{st.title}</div>
                                        {active && (
                                            <div style={{ fontSize: 13, lineHeight: 1.4, color: "rgba(247,247,238,0.88)", marginTop: 8 }}>
                                                {st.desc}
                                            </div>
                                        )}
                                    </button>
                                )
                            })}
                        </div>

                        {/* Right Zooming 2D Hardware Schematic Card */}
                        <div
                            data-fx-tag={effectTagSchematic}
                            style={{
                                backgroundColor: "#FFFFFF",
                                color: "#292919",
                                border: "1px solid #DCDCD0",
                                padding: 20,
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "space-between",
                                boxShadow: "0 24px 48px rgba(0,0,0,0.45)",
                            }}
                        >
                            <div>
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                                    <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.06em", color: "#909083" }}>
                                        POS HUB SCHEMATIC · {step.num}
                                    </span>
                                    <span style={{ fontSize: 11, fontWeight: 700, color: "#134E4A" }}>{step.subtitle}</span>
                                </div>

                                <div style={{ overflow: "hidden", backgroundColor: "#F7F7EE", border: "1px solid #DCDCD0" }}>
                                    <motion.svg
                                        viewBox="0 0 360 170"
                                        data-fx-tag="[FX-POS-EXPLODED]"
                                        animate={animateOn ? { scale: step.zoomScale } : { scale: 1 }}
                                        transition={{ type: "spring", stiffness: 160, damping: 20 }}
                                        style={{ width: "100%", height: 168, transformOrigin: step.zoomOrigin, display: "block" }}
                                    >
                                        {/* Upper Machined Chassis Layer (lifts smoothly at Steps 02-03!) */}
                                        <g style={{ transform: `translateY(${activeStep === 0 ? 0 : activeStep === 1 ? -14 : -20}px)`, transition: "transform 480ms cubic-bezier(0.22,1,0.36,1)" }}>
                                            <rect x="44" y="34" width="272" height="58" rx="12" fill="#FFFFFF" stroke="#292919" strokeWidth="1.5" />
                                            <rect x="70" y="52" width="66" height="22" rx="4" fill={step.highlight === "core" ? "#FF2A85" : "#DCDCD0"} style={{ transition: "fill 260ms ease" }} />
                                            <circle cx="182" cy="63" r="13" fill={step.highlight === "tap" ? "#FF2A85" : "#292919"} style={{ transition: "fill 260ms ease" }} />
                                            <rect x="224" y="56" width="64" height="15" rx="3" fill={step.highlight === "ports" ? "#FF2A85" : "#909083"} style={{ transition: "fill 260ms ease" }} />
                                            <text x="103" y="106" fontSize="8.5" fontWeight="700" fill="#5C5C4E" textAnchor="middle">CORE CHASSIS</text>
                                            <text x="182" y="106" fontSize="8.5" fontWeight="700" fill="#5C5C4E" textAnchor="middle">NFC TAP</text>
                                            <text x="256" y="106" fontSize="8.5" fontWeight="700" fill="#5C5C4E" textAnchor="middle">RJ45 + 65W PD</text>
                                        </g>
                                        {/* Dashed alignment pins during exploded view */}
                                        <g opacity={activeStep >= 1 ? 0.7 : 0} style={{ transition: "opacity 360ms ease" }}>
                                            <line x1="92" y1="88" x2="92" y2="128" stroke="#909083" strokeWidth="1" strokeDasharray="3 3" />
                                            <line x1="182" y1="88" x2="182" y2="128" stroke="#FF2A85" strokeWidth="1" strokeDasharray="3 3" />
                                            <line x1="270" y1="88" x2="270" y2="128" stroke="#D4AF37" strokeWidth="1" strokeDasharray="3 3" />
                                        </g>
                                        {/* Bottom Mounting & Fastener Baseplate (separates cleanly downward!) */}
                                        <g style={{ transform: `translateY(${activeStep === 0 ? -12 : activeStep === 1 ? 14 : 20}px)`, opacity: activeStep === 0 ? 0.25 : 1, transition: "all 480ms cubic-bezier(0.22,1,0.36,1)" }}>
                                            <rect x="64" y="116" width="232" height="22" rx="7" fill="#292919" />
                                            <circle cx="92" cy="127" r="3" fill="#D4AF37" />
                                            <circle cx="182" cy="127" r="3.5" fill="#FF2A85" />
                                            <circle cx="270" cy="127" r="3" fill="#D4AF37" />
                                            <text x="180" y="152" fontSize="7.5" fontWeight="700" fill="#909083" textAnchor="middle">
                                                {activeStep >= 1 ? "EXPLODED BASEPLATE · INTERNAL FASTENERS & ROUTING" : "UNIBODY COUNTERTOP MOUNT"}
                                            </text>
                                        </g>
                                    </motion.svg>
                                </div>
                            </div>

                            <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 6 }}>
                                {step.specs.map((sp) => (
                                    <div key={sp} style={{ fontSize: 12, fontWeight: 700, color: "#292919", display: "flex", alignItems: "center", gap: 8 }}>
                                        <span style={{ color: "#FF2A85" }}>●</span>
                                        <span>{sp}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                </div>
            </div>

            {/* PART B: RETAIL LIGHT PARCHMENT — slides UP and physically wipes OVER pinned Retail Gallery! */}
            <div
                data-nav-theme="light"
                style={{
                    position: "relative",
                    zIndex: 4,
                    overflow: "visible",
                    backgroundColor: "#F7F7EE",
                    color: "#292919",
                    borderTop: "1px solid #DCDCD0",
                    boxShadow: "0 -18px 40px rgba(0,0,0,0.22)",
                    padding: isCompact ? "44px 20px 72px 20px" : "56px 48px 88px 268px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 36,
                }}
            >
                <div style={{ display: "grid", gridTemplateColumns: isCompact ? "1fr" : "1fr 1fr", gap: 16 }}>
                    {[
                        { tag: "OMNICHANNEL RETAIL", title: "Tap to Pay in 18 countries", body: "Turn every associate’s smartphone into a fast, zero-hardware checkout register.", pos: "20% 25%" },
                        { tag: "CLIENTELING", title: "Unified VIP profiles", body: "See online browse history, fit notes, and loyalty tier right at the store counter.", pos: "80% 75%" },
                    ].map((c) => (
                        <div key={c.title} style={{ position: "relative", padding: 14, overflow: "hidden", backgroundColor: "#1A1B16" }}>
                            <img decoding="async"
                                src={oilSilkTexture}
                                alt=""
                                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: c.pos, filter: "brightness(0.8)" }}
                            />
                            <div style={{ position: "relative", zIndex: 2, backgroundColor: "#FFFFFF", border: "1px solid #DCDCD0", padding: 20, boxShadow: "0 16px 32px rgba(0,0,0,0.28)" }}>
                                <div style={{ fontSize: 10, fontWeight: 700, color: "#909083", marginBottom: 8 }}>{c.tag}</div>
                                <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 6 }}>{c.title}</div>
                                <p style={{ margin: 0, fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 21, lineHeight: 1.08, color: "#5C5C4E" }}>{c.body}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div style={{ display: "grid", gridTemplateColumns: isCompact ? "1fr" : "1fr 1fr", gap: "18px 36px", borderTop: "1px solid #DCDCD0", paddingTop: 20 }}>
                    {RETAIL_DIR.map((item) => (
                        <div key={item.title}>
                            <div style={{ fontSize: 14, fontWeight: 700, color: "#292919" }}>
                                {item.title} <span style={{ color: "#909083" }}>↗</span>
                            </div>
                            <div style={{ fontSize: 13, lineHeight: 1.35, color: "#909083", marginTop: 2 }}>{item.desc}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

RetailScrollytellingStage.defaultProps = {
    retailImage: "https://framerusercontent.com/images/sq6HvhiE8iAcgS4SAlImtbzBY4.jpg",
    oilSilkTexture: "https://framerusercontent.com/images/CFvgVHEoCt7pzQdm0soRkMGYDw.jpg",
    chapterTitle: "Retail",
    leadText: "Unify every physical counter and digital cart with hardware crafted for speed.",
    imageTagRetail: "[IMG-RETAIL-BG]",
    effectTagScrolly: "[FX-RETAIL-SCROLLYTELLING]",
    effectTagSchematic: "[FX-POS-SCHEMATIC]",
    enableMotion: true,
}

addPropertyControls(RetailScrollytellingStage, {
    retailImage: { type: ControlType.Image, title: "Gallery 2D Art" },
    oilSilkTexture: { type: ControlType.Image, title: "Oil Silk BG" },
    chapterTitle: { type: ControlType.String, title: "Title", defaultValue: "Retail" },
    leadText: {
        type: ControlType.String,
        title: "Lead Quote",
        displayTextArea: true,
        defaultValue: "Unify every physical counter and digital cart with hardware crafted for speed.",
    },
    imageTagRetail: { type: ControlType.String, title: "Tag: Retail IMG", defaultValue: "[IMG-RETAIL-BG]" },
    effectTagScrolly: { type: ControlType.String, title: "Tag: Scrolly FX", defaultValue: "[FX-RETAIL-SCROLLYTELLING]" },
    effectTagSchematic: { type: ControlType.String, title: "Tag: Schematic FX", defaultValue: "[FX-POS-SCHEMATIC]" },
    enableMotion: { type: ControlType.Boolean, title: "2.5D Motion", defaultValue: true },
})
