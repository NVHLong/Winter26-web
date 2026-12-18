import * as React from "react"
import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { addPropertyControls, ControlType, RenderTarget } from "../lib/framer-shim"
import { useInViewport } from "./useInViewport.tsx"

const CHECKOUT_MODES = [
    { id: "passkey", label: "Shop Pay Passkey", time: "1.4s", lift: "+15.2% conversion", detail: "Face ID / Touch ID biometric recognition skips SMS codes completely." },
    { id: "split", label: "Split-Shipping", time: "2 parcels", lift: "Zero cart drop", detail: "In-stock skate decks ship today while pre-order editions ship on release." },
    { id: "duties", label: "Duties Included", time: "150+ markets", lift: "Zero surprise fees", detail: "Landed customs & VAT calculated instantaneously at checkout." },
]

const CHECKOUT_DIR = [
    { title: "Apple Pay & Shop Pay co-buttons", desc: "Dynamic wallet ordering tuned to each buyer's device and locale." },
    { title: "One-page checkout extensions", desc: "Embed upsells, gift notes, and loyalty redemptions without slowing LCP." },
    { title: "Pre-order & try-before-you-buy", desc: "Authorize partial deposits natively with automated balance capture." },
    { title: "Address autocomplete v2", desc: "Sub-100ms localized postal validation across 240 countries." },
    { title: "Shop Pay Installments global", desc: "Flexible split payments with transparent zero-APR terms." },
    { title: "Checkout branding API", desc: "Match antique serif headings and custom button radii cleanly." },
    { title: "Bot-shielded flash drop queue", desc: "Fair cryptographic waitlists for high-hype limited collector drops." },
    { title: "Post-purchase 1-click offers", desc: "Add matching wheels or hardware right on the thank-you screen." },
]

interface Props {
    checkoutImage?: string
    oilSilkTexture?: string
    chapterTitle: string
    leadText: string
    imageTagCheckout?: string
    effectTagExpress?: string
    enableMotion: boolean
    style?: React.CSSProperties
}

/**
 * Chapter VI (#checkout) — Twilight Marble Colonnade + 1-Tap Shop Pay Express Widget + 6+6 Oil-Silk Cards
 * Tags: [IMG-CHECKOUT-BG], [FX-CHECKOUT-EXPRESS], [FX-TORN-PAPER]
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight fixed
 */
export default function CheckoutStage(props: Props) {
    const {
        checkoutImage,
        oilSilkTexture,
        chapterTitle,
        leadText,
        imageTagCheckout = "[IMG-CHECKOUT-BG]",
        effectTagExpress = "[FX-CHECKOUT-EXPRESS]",
        enableMotion,
    } = props

    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const rootRef = useRef<HTMLDivElement>(null)
    const openerRef = useRef<HTMLDivElement>(null)
    const pinRef = useRef<HTMLDivElement>(null)
    const bgRef = useRef<HTMLDivElement>(null)
    const inView = useInViewport(rootRef, "260px")
    const [modeIdx, setModeIdx] = useState(0)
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

    useEffect(() => {
        if (isCanvas || typeof window === "undefined") return
        const onScroll = () => {
            const track = openerRef.current
            const pinEl = pinRef.current
            if (!track || !pinEl) return
            const rect = track.getBoundingClientRect()
            const vh = window.innerHeight || 900
            if (rect.top > 0 && rect.top < vh) {
                const shift = -rect.top * 0.36
                pinEl.style.transform = "translate3d(0," + shift.toFixed(1) + "px,0)"
                pinEl.style.visibility = "visible"
            } else if (rect.bottom < vh) {
                const exitDist = Math.min(Math.max(vh - rect.bottom, 0), rect.height + 140)
                pinEl.style.transform = "translate3d(0," + exitDist.toFixed(1) + "px,0)"
                pinEl.style.visibility = rect.bottom < -160 ? "hidden" : "visible"
            } else {
                pinEl.style.transform = "translate3d(0,0,0)"
                pinEl.style.visibility = "visible"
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
    }, [isCanvas])

    const animateOn = enableMotion && !isCanvas && inView
    const firstChar = leadText ? leadText.charAt(0) : "E"
    const restText = leadText ? leadText.slice(1) : ""
    const curMode = CHECKOUT_MODES[modeIdx] || CHECKOUT_MODES[0]

    return (
        <div
            ref={rootRef}
            id="checkout"
            data-chapter-id="checkout"
            style={{
                position: "relative",
                width: "100%",
                height: "100%",
                backgroundColor: "#11120E",
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                overflow: "visible",
                ...props.style,
            }}
        >
            {/* PART A: DARK COLONNADE OPENER */}
            <div
                ref={openerRef}
                data-nav-theme="dark"
                onMouseMove={(e) => {
                    if (!animateOn || !bgRef.current) return
                    const r = e.currentTarget.getBoundingClientRect()
                    const mx = (e.clientX - r.left) / r.width - 0.5
                    const my = (e.clientY - r.top) / r.height - 0.5
                    bgRef.current.style.transform = "translate3d(" + (-mx * 14).toFixed(1) + "px," + (-my * 8).toFixed(1) + "px,0)"
                }}
                style={{ position: "relative", zIndex: 1, overflow: "visible" }}
            >
                <div
                    ref={pinRef}
                    style={{
                        position: "relative",
                        padding: isCompact ? "96px 20px 124px 20px" : "116px 48px 144px 268px",
                        minHeight: isCompact ? 660 : 740,
                        color: "#F7F7EE",
                        overflow: "hidden",
                    }}
                >
                    <div
                        ref={bgRef}
                        style={{ position: "absolute", inset: "-3%", transition: "transform 220ms ease-out" }}
                    >
                        <img decoding="async"
                            src={checkoutImage}
                            alt="Renaissance twilight marble colonnade overlooking alpine lake"
                            data-img-tag={imageTagCheckout}
                            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "68% 50%", display: "block" }}
                        />
                        <div
                            style={{
                                position: "absolute",
                                inset: 0,
                                background: "linear-gradient(90deg, rgba(12,13,10,0.88) 0%, rgba(12,13,10,0.56) 52%, rgba(12,13,10,0.16) 100%)",
                            }}
                        />
                        {/* [FX-CHECKOUT-BUTTERFLIES] Two animated flapping cobalt-blue Morpho butterflies */}
                        <div data-fx-tag="[FX-CHECKOUT-BUTTERFLIES]" style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 3 }}>
                            {[
                                { x: "66%", y: "24%", size: 46, dur: 6.4, delay: 0, rot: -14 },
                                { x: "78%", y: "42%", size: 36, dur: 5.2, delay: 1.3, rot: 12 },
                            ].map((bf, i) => (
                                <motion.div
                                    key={i}
                                    animate={animateOn ? { x: [0, 22, -14, 10, 0], y: [0, -18, -6, 12, 0], rotate: [bf.rot - 8, bf.rot + 10, bf.rot - 4, bf.rot - 8] } : undefined}
                                    transition={{ duration: bf.dur, delay: bf.delay, repeat: Infinity, ease: "easeInOut" }}
                                    style={{ position: "absolute", left: bf.x, top: bf.y, width: bf.size, height: bf.size }}
                                >
                                    <motion.svg
                                        viewBox="0 0 64 56"
                                        animate={animateOn ? { scaleX: [1, 0.28, 1] } : undefined}
                                        transition={{ duration: 0.42 + i * 0.08, repeat: Infinity, ease: "easeInOut" }}
                                        style={{ width: "100%", height: "100%", filter: "drop-shadow(0 6px 12px rgba(37, 99, 235, 0.55))" }}
                                    >
                                        <path d="M32 28 C 22 6, 4 6, 6 24 C 8 34, 18 35, 29 31 C 16 36, 12 48, 22 50 C 28 51, 31 40, 32 34 Z" fill="#2563EB" stroke="#93C5FD" strokeWidth="1.2" />
                                        <path d="M32 28 C 42 6, 60 6, 58 24 C 56 34, 46 35, 35 31 C 48 36, 52 48, 42 50 C 36 51, 33 40, 32 34 Z" fill="#1D4ED8" stroke="#93C5FD" strokeWidth="1.2" />
                                        <ellipse cx="32" cy="30" rx="2.2" ry="12" fill="#0F172A" />
                                    </motion.svg>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div style={{ position: "relative", zIndex: 4, maxWidth: 880 }}>
                        <h2 style={{ margin: 0, fontSize: isCompact ? 64 : "clamp(76px, 9.5vw, 152px)", fontWeight: 700, lineHeight: 0.9, letterSpacing: "-0.03em", color: "#F7F7EE" }}>
                            {chapterTitle}
                        </h2>
                        <p
                            style={{
                                marginTop: isCompact ? 20 : 30,
                                marginBottom: 34,
                                maxWidth: 600,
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

                        {/* Interactive Express Checkout Pill Card */}
                        <div
                            data-fx-tag={effectTagExpress}
                            style={{
                                maxWidth: 540,
                                backgroundColor: "#FFFFFF",
                                color: "#292919",
                                padding: 18,
                                boxShadow: "0 20px 44px rgba(0,0,0,0.38)",
                            }}
                        >
                            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
                                {CHECKOUT_MODES.map((m, idx) => (
                                    <button
                                        key={m.id}
                                        type="button"
                                        onClick={() => setModeIdx(idx)}
                                        style={{
                                            border: idx === modeIdx ? "1px solid #292919" : "1px solid #DCDCD0",
                                            backgroundColor: idx === modeIdx ? "#292919" : "#F7F7EE",
                                            color: idx === modeIdx ? "#F7F7EE" : "#292919",
                                            borderRadius: 9999,
                                            padding: "5px 12px",
                                            fontSize: 11,
                                            fontWeight: 700,
                                            cursor: "pointer",
                                        }}
                                    >
                                        {m.label}
                                    </button>
                                ))}
                            </div>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                                <span style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em" }}>{curMode.time}</span>
                                <span style={{ fontSize: 11, fontWeight: 700, color: "#FF2A85" }}>{curMode.lift}</span>
                            </div>
                            <div style={{ fontSize: 13, lineHeight: 1.4, color: "#5C5C4E" }}>{curMode.detail}</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* PART B: LIGHT PARCHMENT SHEET */}
            <div
                data-nav-theme="light"
                style={{
                    position: "relative",
                    zIndex: 5,
                    overflow: "visible",
                    backgroundColor: "#F7F7EE",
                    color: "#292919",
                    borderTop: "1px solid #DCDCD0",
                    boxShadow: "0 -18px 40px rgba(0,0,0,0.22)",
                    padding: isCompact ? "44px 20px 64px 20px" : "56px 48px 76px 268px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 36,
                }}
            >

                <div style={{ display: "grid", gridTemplateColumns: isCompact ? "1fr" : "1fr 1fr", gap: 16 }}>
                    <div style={{ padding: 14, backgroundImage: oilSilkTexture ? `url(${oilSilkTexture})` : undefined, backgroundSize: "cover", backgroundPosition: "18% 40%", backgroundColor: "#292919" }}>
                        <div style={{ backgroundColor: "#FFFFFF", padding: 20, minHeight: 132 }}>
                            <div style={{ fontSize: 10, fontWeight: 700, color: "#909083", letterSpacing: "0.06em", marginBottom: 8 }}>BIOMETRIC SPEED</div>
                            <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 6 }}>Shop Pay biometric passkeys</div>
                            <p style={{ margin: 0, fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 20, lineHeight: 1.08, color: "#5C5C4E" }}>
                                Authenticate returning buyers instantly with native device passkeys across web and mobile browsers.
                            </p>
                        </div>
                    </div>
                    <div style={{ padding: 14, backgroundImage: oilSilkTexture ? `url(${oilSilkTexture})` : undefined, backgroundSize: "cover", backgroundPosition: "80% 55%", backgroundColor: "#292919" }}>
                        <div style={{ backgroundColor: "#FFFFFF", padding: 20, minHeight: 132 }}>
                            <div style={{ fontSize: 10, fontWeight: 700, color: "#909083", letterSpacing: "0.06em", marginBottom: 8 }}>GLOBAL CONVERSION</div>
                            <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 6 }}>Split-shipping & localized duties</div>
                            <p style={{ margin: 0, fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 20, lineHeight: 1.08, color: "#5C5C4E" }}>
                                Present crystal-clear delivery dates and guaranteed customs totals in 130+ local currencies.
                            </p>
                        </div>
                    </div>
                </div>

                <div>
                    <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", color: "#909083", marginBottom: 16 }}>
                        MORE IN CHECKOUT · CHAPTER VI
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: isCompact ? "1fr" : "1fr 1fr", gap: "18px 34px", borderTop: "1px solid #DCDCD0", paddingTop: 20 }}>
                        {CHECKOUT_DIR.map((item) => (
                            <div key={item.title}>
                                <div style={{ fontSize: 14, fontWeight: 700 }}>{item.title} <span style={{ color: "#909083" }}>↗</span></div>
                                <div style={{ fontSize: 13, lineHeight: 1.35, color: "#909083", marginTop: 2 }}>{item.desc}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

CheckoutStage.defaultProps = {
    checkoutImage: "https://framerusercontent.com/images/Pq3a6NK5w70TJxoydrLdXLlsv8.jpg",
    oilSilkTexture: "https://framerusercontent.com/images/CFvgVHEoCt7pzQdm0soRkMGYDw.jpg",
    chapterTitle: "Checkout",
    leadText: "Every millisecond counts — give buyers the highest-converting checkout on the internet.",
    imageTagCheckout: "[IMG-CHECKOUT-BG]",
    effectTagExpress: "[FX-CHECKOUT-EXPRESS]",
    enableMotion: true,
}

addPropertyControls(CheckoutStage, {
    checkoutImage: { type: ControlType.Image, title: "Colonnade 2D Art" },
    oilSilkTexture: { type: ControlType.Image, title: "Oil Silk BG" },
    chapterTitle: { type: ControlType.String, title: "Title", defaultValue: "Checkout" },
    leadText: { type: ControlType.String, title: "Lead Quote", displayTextArea: true, defaultValue: "Every millisecond counts — give buyers the highest-converting checkout on the internet." },
    imageTagCheckout: { type: ControlType.String, title: "Tag: Checkout IMG", defaultValue: "[IMG-CHECKOUT-BG]" },
    effectTagExpress: { type: ControlType.String, title: "Tag: Express FX", defaultValue: "[FX-CHECKOUT-EXPRESS]" },
    enableMotion: { type: ControlType.Boolean, title: "2.5D Motion", defaultValue: true },
})
