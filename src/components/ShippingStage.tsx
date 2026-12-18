import * as React from "react"
import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { addPropertyControls, ControlType, RenderTarget } from "../lib/framer-shim"
import { useInViewport } from "./useInViewport.tsx"

const PACKAGES = [
    { name: "Skate Deck Box", dims: "33 × 9 × 4 in", weight: "3.4 lb", carrier: "FedEx 2Day", rate: "$11.40", save: "Save 48%" },
    { name: "Collector Mailer", dims: "14 × 11 × 2 in", weight: "1.1 lb", carrier: "USPS Priority", rate: "$6.85", save: "Save 42%" },
    { name: "International Express", dims: "18 × 12 × 6 in", weight: "4.8 lb", carrier: "DHL Express DDP", rate: "$24.90", save: "Duties prepaid" },
]

const SHIPPING_DIR = [
    { title: "Multi-carrier batch label printing", desc: "Generate up to 250 thermal shipping labels and customs forms in a single click." },
    { title: "Automated HS tariff classification", desc: "AI-assigned 10-digit customs codes prevent border delays across 190 destinations." },
    { title: "Carrier pickup scheduling", desc: "Book daily FedEx, UPS, and DHL courier pickups directly from Fulfillment Admin." },
    { title: "Smart box algorithm", desc: "Auto-select optimal box dimensions at checkout for accurate dimensional weight rates." },
    { title: "Branded delivery notifications", desc: "Keep every transit milestone styled in your antique serif & olive brand palette." },
]

interface Props {
    shippingImage?: string
    oilSilkTexture?: string
    chapterTitle: string
    leadText: string
    imageTagShipping?: string
    effectTagKey?: string
    effectTagLabel?: string
    enableMotion: boolean
    style?: React.CSSProperties
}

/**
 * Chapter XI (#shipping) — Olive Twilight Venetian Tower + Glowing Floating Golden Key + FedEx/Packaging UI Cards
 * Tags: [IMG-SHIPPING-BG], [FX-SHIPPING-GOLDEN-KEY], [FX-SHIPPING-LABEL], [FX-TORN-PAPER]
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight fixed
 */
export default function ShippingStage(props: Props) {
    const {
        shippingImage,
        oilSilkTexture,
        chapterTitle,
        leadText,
        imageTagShipping = "[IMG-SHIPPING-BG]",
        effectTagKey = "[FX-SHIPPING-GOLDEN-KEY]",
        effectTagLabel = "[FX-SHIPPING-LABEL]",
        enableMotion,
    } = props

    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const rootRef = useRef<HTMLDivElement>(null)
    const openerRef = useRef<HTMLDivElement>(null)
    const pinRef = useRef<HTMLDivElement>(null)
    const bgRef = useRef<HTMLDivElement>(null)
    const keyFxRef = useRef<HTMLDivElement>(null)
    const inView = useInViewport(rootRef, "260px")
    const [pkgIdx, setPkgIdx] = useState(0)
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

    // Zero-JS GPU sticky handled natively by CSS position: sticky

    const animateOn = enableMotion && !isCanvas && inView
    const firstChar = leadText ? leadText.charAt(0) : "U"
    const restText = leadText ? leadText.slice(1) : ""
    const curPkg = PACKAGES[pkgIdx] || PACKAGES[0]

    return (
        <div
            ref={rootRef}
            id="shipping"
            data-chapter-id="shipping"
            style={{
                position: "relative",
                width: "100%",
                height: "100%",
                backgroundColor: "#202821",
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                overflow: "visible",
                ...props.style,
            }}
        >
            {/* PART A: OLIVE TWILIGHT TOWER + FLOATING GOLDEN KEY */}
            <div
                ref={openerRef}
                data-nav-theme="dark"
                onMouseMove={(e) => {
                    if (!animateOn || !bgRef.current) return
                    const r = e.currentTarget.getBoundingClientRect()
                    const mx = (e.clientX - r.left) / r.width - 0.5
                    const my = (e.clientY - r.top) / r.height - 0.5
                    bgRef.current.style.transform = "translate3d(" + (-mx * 14).toFixed(1) + "px," + (-my * 8).toFixed(1) + "px,0)"
                    if (keyFxRef.current) keyFxRef.current.style.transform = "translate3d(" + (mx * 20).toFixed(1) + "px," + (my * 12).toFixed(1) + "px,0)"
                }}
                style={{ position: "relative", zIndex: 1, overflow: "visible" }}
            >
                <div
                    ref={pinRef}
                    style={{
                        position: isCanvas ? "relative" : "sticky", top: 0,
                        padding: isCompact ? "96px 20px 124px 20px" : "116px 48px 144px 268px",
                        minHeight: isCompact ? 620 : 720,
                        color: "#F7F7EE",
                        overflow: "hidden",
                    }}
                >
                    <div
                        ref={bgRef}
                        style={{ position: "absolute", inset: "-3%", transition: "transform 220ms ease-out" }}
                    >
                        <img decoding="async"
                            src={shippingImage}
                            alt="Olive twilight Renaissance tower with glowing golden skeleton key"
                            data-img-tag={imageTagShipping}
                            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "74% 46%", display: "block" }}
                        />
                        <div
                            style={{
                                position: "absolute",
                                inset: 0,
                                background: "linear-gradient(90deg, rgba(22,28,22,0.88) 0%, rgba(22,28,22,0.5) 50%, rgba(22,28,22,0.12) 100%)",
                            }}
                        />
                    </div>

                    {/* [FX-SHIPPING-GOLDEN-RAYS] Slowly rotating golden rays + rising golden motes on parallax foreground */}
                    <div
                        ref={keyFxRef}
                        data-fx-tag={effectTagKey}
                        style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 2, overflow: "hidden", transition: "transform 220ms ease-out" }}
                    >
                        <motion.div
                            animate={animateOn ? { rotate: 360, opacity: [0.24, 0.52, 0.24] } : { opacity: 0.28 }}
                            transition={{ rotate: { duration: 42, repeat: Infinity, ease: "linear" }, opacity: { duration: 5.4, repeat: Infinity, ease: "easeInOut" } }}
                            style={{
                                position: "absolute",
                                right: isCompact ? "4%" : "14%",
                                top: "4%",
                                width: 340,
                                height: 340,
                                borderRadius: "50%",
                                background:
                                    "repeating-conic-gradient(from 0deg, rgba(255,218,118,0.22) 0deg 8deg, rgba(255,218,118,0) 8deg 30deg)",
                                WebkitMaskImage: "radial-gradient(circle, black 10%, transparent 72%)",
                                maskImage: "radial-gradient(circle, black 10%, transparent 72%)",
                                mixBlendMode: "screen",
                            }}
                        />
                        <motion.div
                            animate={animateOn ? { opacity: [0.26, 0.62, 0.26], scale: [0.94, 1.12, 0.94] } : undefined}
                            transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
                            style={{
                                position: "absolute",
                                right: isCompact ? "10%" : "19%",
                                top: "14%",
                                width: 240,
                                height: 240,
                                borderRadius: "50%",
                                background: "radial-gradient(circle, rgba(255,218,118,0.46) 0%, rgba(212,175,55,0.14) 48%, rgba(212,175,55,0) 75%)",
                                mixBlendMode: "screen",
                            }}
                        />
                        {[
                            { r: "22%", t: "46%", s: 3.0, d: 4.8, del: 0 },
                            { r: "26%", t: "38%", s: 2.2, d: 5.6, del: 0.8 },
                            { r: "18%", t: "42%", s: 2.6, d: 5.1, del: 1.5 },
                            { r: "24%", t: "52%", s: 3.4, d: 6.2, del: 0.4 },
                            { r: "29%", t: "48%", s: 2.0, d: 4.9, del: 2.1 },
                            { r: "20%", t: "30%", s: 2.4, d: 5.4, del: 1.1 },
                            { r: "25%", t: "24%", s: 2.8, d: 5.8, del: 1.9 },
                        ].map((m, idx) => (
                            <motion.span
                                key={idx}
                                animate={animateOn ? { y: [0, -48, -82], opacity: [0, 0.92, 0], scale: [0.7, 1.25, 0.6] } : { opacity: 0.25 }}
                                transition={{ duration: m.d, delay: m.del, repeat: Infinity, ease: "easeOut" }}
                                style={{
                                    position: "absolute",
                                    right: m.r,
                                    top: m.t,
                                    width: m.s,
                                    height: m.s,
                                    borderRadius: "50%",
                                    backgroundColor: "#FFE89E",
                                    boxShadow: "0 0 8px rgba(255,216,110,0.85)",
                                }}
                            />
                        ))}
                    </div>

                    <div style={{ position: "relative", zIndex: 4, maxWidth: 640 }}>
                        <h2 style={{ margin: 0, fontSize: isCompact ? 62 : "clamp(74px, 9.5vw, 152px)", fontWeight: 700, lineHeight: 0.9, letterSpacing: "-0.03em", color: "#F7F7EE" }}>
                            {chapterTitle}
                        </h2>
                        <p
                            style={{
                                marginTop: isCompact ? 20 : 30,
                                marginBottom: 28,
                                maxWidth: 560,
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
                        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 14px", borderRadius: 9999, border: "1px solid rgba(255,213,107,0.45)", backgroundColor: "rgba(22,28,22,0.55)", fontSize: 11, fontWeight: 700, letterSpacing: "0.05em", color: "#FFD56B" }}>
                            CHAPTER XI · GLOBAL FULFILLMENT &amp; CARRIER NETWORK
                        </div>
                    </div>
                </div>
            </div>

            {/* PART B: LIGHT PARCHMENT SHEET (flows SEAMLESSLY into full-light Chapter XII Developer!) */}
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
                    padding: isCompact ? "44px 20px 64px 20px" : "56px 48px 72px 268px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 36,
                }}
            >

                {/* 6 + 6 Oil-Silk Framed Shipping Label & Packaging Selector */}
                <div data-fx-tag={effectTagLabel} style={{ display: "grid", gridTemplateColumns: isCompact ? "1fr" : "1fr 1fr", gap: 16 }}>
                    <div style={{ padding: 14, backgroundImage: oilSilkTexture ? `url(${oilSilkTexture})` : undefined, backgroundSize: "cover", backgroundPosition: "22% 55%", backgroundColor: "#292919" }}>
                        <div style={{ backgroundColor: "#FFFFFF", padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #DCDCD0", paddingBottom: 10 }}>
                                <span style={{ fontSize: 13, fontWeight: 800, letterSpacing: "-0.02em" }}>{curPkg.carrier}</span>
                                <span style={{ fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 9999, backgroundColor: "#F7F7EE", border: "1px solid #DCDCD0", color: "#292919" }}>{curPkg.save}</span>
                            </div>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                                <div>
                                    <div style={{ fontSize: 10, fontWeight: 700, color: "#909083" }}>SHIP TO · FLORENCE / NYC</div>
                                    <div style={{ fontSize: 16, fontWeight: 700, marginTop: 2 }}>mvse Collector Order #W26-4091</div>
                                </div>
                                <div style={{ fontSize: 22, fontWeight: 700 }}>{curPkg.rate}</div>
                            </div>
                            {/* Crisp SVG Barcode Strip */}
                            <div style={{ display: "flex", alignItems: "center", gap: 2, height: 28, paddingTop: 4 }}>
                                {[3,1,2,4,1,2,1,3,2,1,4,2,1,2,3,1,2,1,4,2,1,3,1,2,2,3,1,2,4,1].map((w, idx) => (
                                    <span key={idx} style={{ width: w * 2, height: "100%", backgroundColor: idx % 2 === 0 ? "#292919" : "transparent", display: "inline-block" }} />
                                ))}
                            </div>
                            <div style={{ fontSize: 11, color: "#909083" }}>Dims: {curPkg.dims} · Weight: {curPkg.weight} · Automated customs attached</div>
                        </div>
                    </div>

                    <div style={{ padding: 14, backgroundImage: oilSilkTexture ? `url(${oilSilkTexture})` : undefined, backgroundSize: "cover", backgroundPosition: "78% 45%", backgroundColor: "#292919" }}>
                        <div style={{ backgroundColor: "#FFFFFF", padding: 20, height: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 12 }}>
                            <div>
                                <div style={{ fontSize: 10, fontWeight: 700, color: "#909083", letterSpacing: "0.06em", marginBottom: 8 }}>SMART PACKAGING SELECTOR</div>
                                <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 6 }}>Choose optimal box per SKU</div>
                                <p style={{ margin: 0, fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 19, lineHeight: 1.08, color: "#5C5C4E" }}>
                                    Preview real-time carrier discounts as you switch packaging presets for decks, apparel, and global boxes.
                                </p>
                            </div>
                            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                                {PACKAGES.map((p, idx) => (
                                    <button
                                        key={p.name}
                                        type="button"
                                        onClick={() => setPkgIdx(idx)}
                                        style={{
                                            border: idx === pkgIdx ? "1px solid #292919" : "1px solid #DCDCD0",
                                            backgroundColor: idx === pkgIdx ? "#292919" : "#F7F7EE",
                                            color: idx === pkgIdx ? "#F7F7EE" : "#292919",
                                            borderRadius: 9999,
                                            padding: "5px 11px",
                                            fontSize: 11,
                                            fontWeight: 700,
                                            cursor: "pointer",
                                        }}
                                    >
                                        {p.name}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", color: "#909083", marginBottom: 16 }}>
                        MORE IN SHIPPING · CHAPTER XI
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: isCompact ? "1fr" : "1fr 1fr", gap: "16px 34px", borderTop: "1px solid #DCDCD0", paddingTop: 20 }}>
                        {SHIPPING_DIR.map((item) => (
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

ShippingStage.defaultProps = {
    shippingImage: "https://framerusercontent.com/images/wgGI9djhEElpBkEEFC4Fdvifu4.jpg",
    oilSilkTexture: "https://framerusercontent.com/images/CFvgVHEoCt7pzQdm0soRkMGYDw.jpg",
    chapterTitle: "Shipping",
    leadText: "Unlock faster global fulfillment, pre-negotiated carrier rates, and borderless customs from day one.",
    imageTagShipping: "[IMG-SHIPPING-BG]",
    effectTagKey: "[FX-SHIPPING-GOLDEN-KEY]",
    effectTagLabel: "[FX-SHIPPING-LABEL]",
    enableMotion: true,
}

addPropertyControls(ShippingStage, {
    shippingImage: { type: ControlType.Image, title: "Twilight Key Art" },
    oilSilkTexture: { type: ControlType.Image, title: "Oil Silk BG" },
    chapterTitle: { type: ControlType.String, title: "Title", defaultValue: "Shipping" },
    leadText: { type: ControlType.String, title: "Lead Quote", displayTextArea: true, defaultValue: "Unlock faster global fulfillment, pre-negotiated carrier rates, and borderless customs from day one." },
    imageTagShipping: { type: ControlType.String, title: "Tag: Shipping IMG", defaultValue: "[IMG-SHIPPING-BG]" },
    effectTagKey: { type: ControlType.String, title: "Tag: Golden Key FX", defaultValue: "[FX-SHIPPING-GOLDEN-KEY]" },
    effectTagLabel: { type: ControlType.String, title: "Tag: Label FX", defaultValue: "[FX-SHIPPING-LABEL]" },
    enableMotion: { type: ControlType.Boolean, title: "2.5D Motion", defaultValue: true },
})
