import * as React from "react"
import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { addPropertyControls, ControlType, RenderTarget } from "../lib/framer-shim"
import { useInViewport } from "./useInViewport.tsx"

const B2B_TIERS = [
    { tier: "Flagship Galleries", discount: "45% Wholesale", terms: "Net 60 · Auto-PO", moq: "Min 12 decks", note: "Custom regional price lists with vaulted deposit invoices and multi-location ship-to." },
    { tier: "Boutique Skate Shops", discount: "38% Wholesale", terms: "Net 30 · ACH", moq: "Min 6 decks", note: "Self-serve buyer portal with instant volume breaks and quick-order matrix." },
    { tier: "Global Distributors", discount: "52% Volume", terms: "Wire + Duties", moq: "Min 48 decks", note: "Multi-currency B2B catalogs with automated commercial invoice generation." },
]

const B2B_CARDS = [
    { eyebrow: "CATALOGS", title: "Dynamic B2B price lists", desc: "Assign custom tier discounts, quantity increments, and regional currency catalogs to every company location." },
    { eyebrow: "PORTAL", title: "Self-serve wholesale reordering", desc: "Let wholesale buyers reorder past seasonal drops in seconds with saved payment terms and PO numbers." },
    { eyebrow: "TERMS & INVOICES", title: "Flexible Net terms & deposits", desc: "Collect upfront deposits on pre-season wholesale orders and auto-invoice the remaining balance on dispatch." },
    { eyebrow: "APPROVALS", title: "Company roles & spend limits", desc: "Empower regional store buyers to build carts while headquarters approves orders above threshold." },
]

const B2B_DIR = [
    { title: "Company location metafields", desc: "Store tax IDs, loading dock hours, and sales rep assignments per buyer." },
    { title: "Draft-to-order B2B workflows", desc: "Review custom freight quotes before converting wholesale drafts to live orders." },
    { title: "VAT & tax exemption verification", desc: "Auto-validate EU VAT and US resale certificates directly at checkout." },
    { title: "ACH & SEPA bank transfers", desc: "Accept low-fee high-value wholesale settlements with auto reconciliation." },
    { title: "B2B quick-order matrix", desc: "Enter size-run quantities across entire collections on a single dense grid." },
    { title: "Sales rep attribution", desc: "Track wholesale commission pipelines per account manager inside Admin." },
    { title: "Custom shipping rate cards", desc: "Apply palletized freight rules automatically based on order weight and zone." },
    { title: "Headless B2B Storefront API", desc: "Power bespoke Hydrogen wholesale portals with native company context." },
    { title: "Scheduled catalog launches", desc: "Unlock private lookbooks exclusively for approved retail partners." },
    { title: "Multi-buyer company notifications", desc: "Copy accounts payable automatically on every invoice and tracking update." },
]

interface Props {
    b2bImage?: string
    oilSilkTexture?: string
    chapterTitle: string
    leadText: string
    imageTagB2B?: string
    effectTagCatalog?: string
    enableMotion: boolean
    style?: React.CSSProperties
}

/**
 * Chapter IX (#b2b) — Renaissance Nocturnal Study & Brass Balance + Wholesale Tier Switcher + 6+6 Oil-Silk Cards
 * Tags: [IMG-B2B-FINANCE-BG], [FX-B2B-CATALOG], [FX-TORN-PAPER]
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight fixed
 */
export default function B2BStage(props: Props) {
    const { b2bImage, oilSilkTexture, chapterTitle, leadText, imageTagB2B = "[IMG-B2B-BG]", effectTagCatalog = "[FX-B2B-CATALOG]", enableMotion } = props
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const rootRef = useRef<HTMLDivElement>(null)
    const openerRef = useRef<HTMLDivElement>(null)
    const pinRef = useRef<HTMLDivElement>(null)
    const bgRef = useRef<HTMLDivElement>(null)
    const duoRef = useRef<HTMLDivElement>(null)
    const inView = useInViewport(rootRef, "260px")
    const [tierIdx, setTierIdx] = useState(0)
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
    const firstChar = leadText ? leadText.charAt(0) : "W"
    const restText = leadText ? leadText.slice(1) : ""
    const curTier = B2B_TIERS[tierIdx] || B2B_TIERS[0]

    return (
        <div
            ref={rootRef}
            id="b2b"
            data-chapter-id="b2b"
            style={{
                position: "relative",
                width: "100%",
                height: "100%",
                backgroundColor: "#14120C",
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                overflow: "visible",
                ...props.style,
            }}
        >
            <div
                ref={openerRef}
                data-nav-theme="dark"
                onMouseMove={(e) => {
                    if (!animateOn) return
                    const r = e.currentTarget.getBoundingClientRect()
                    const mx = (e.clientX - r.left) / r.width - 0.5
                    const my = (e.clientY - r.top) / r.height - 0.5
                    if (bgRef.current) bgRef.current.style.transform = "translate3d(" + (-mx * 12).toFixed(1) + "px," + (-my * 7).toFixed(1) + "px,0)"
                    if (duoRef.current) duoRef.current.style.transform = "translate3d(" + (mx * 16).toFixed(1) + "px," + (my * 7).toFixed(1) + "px,0)"
                }}
                style={{ position: "relative", zIndex: 1, overflow: "visible" }}
            >
                <div
                    ref={pinRef}
                    style={{
                        position: isCanvas ? "relative" : "sticky", top: 0,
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
                        <img
                            src={b2bImage}
                            alt="Renaissance vaulted stone merchant study with brass balance scale and candlelight"
                            data-img-tag={imageTagB2B}
                            loading="lazy" decoding="async" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "76% 42%", display: "block" }}
                        />
                        <div
                            style={{
                                position: "absolute",
                                inset: 0,
                                background: "linear-gradient(90deg, rgba(10,14,18,0.88) 0%, rgba(10,14,18,0.46) 46%, rgba(10,14,18,0.06) 100%)",
                            }}
                        />
                    </div>

                    {/* Layer 2 (BEHIND DUO): Diagonal moonbeam slicing across the marble colonnade */}
                    <div style={{ position: "absolute", inset: 0, zIndex: 2, pointerEvents: "none", overflow: "hidden" }}>
                        <motion.div
                            animate={animateOn ? { opacity: [0.12, 0.28, 0.12], x: [-8, 12, -8] } : { opacity: 0.14 }}
                            transition={{ duration: 9.6, repeat: Infinity, ease: "easeInOut" }}
                            style={{
                                position: "absolute",
                                right: "14%",
                                top: "-10%",
                                width: "36%",
                                height: "120%",
                                background: "linear-gradient(125deg, rgba(196,226,255,0) 18%, rgba(196,226,255,0.22) 50%, rgba(196,226,255,0) 82%)",
                                mixBlendMode: "screen",
                            }}
                        />
                    </div>

                    {/* Layer 3 (SUBJECT): Separated 2.5D Renaissance B2B Duo sharing silver laptop [IMG-B2B-DUO][FX-B2B-DUO-MOTION] */}
                    <div
                        ref={duoRef}
                        data-img-tag="[IMG-B2B-DUO]"
                        data-fx-tag="[FX-B2B-DUO-MOTION]"
                        style={{
                            position: "absolute",
                            right: isCompact ? "-8%" : "2.5%",
                            bottom: "-1%",
                            height: isCompact ? "64%" : "86%",
                            zIndex: 3,
                            pointerEvents: "none",
                            transition: "transform 220ms ease-out",
                            display: "flex",
                            alignItems: "flex-end",
                            justifyContent: "flex-end",
                        }}
                    >
                        <motion.img
                            src="./b2b-duo-fg.webp"
                            alt="Isolated Renaissance B2B duo holding silver laptop in profile"
                            decoding="async"
                            animate={animateOn ? { scaleY: [1, 1.015, 1], y: [0, -3, 0] } : { scaleY: 1, y: 0 }}
                            transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
                            style={{
                                height: "100%",
                                width: "auto",
                                display: "block",
                                transformOrigin: "50% 95%",
                                filter: "drop-shadow(0 16px 30px rgba(4,10,16,0.65))",
                            }}
                        />
                    </div>

                    {/* Layer 4 (IN FRONT OF DUO): Silver-blue laptop screen glow + moonlit courtyard dust [FX-B2B-SCREEN-GLOW] */}
                    <div
                        data-fx-tag="[FX-B2B-SCREEN-GLOW]"
                        style={{
                            position: "absolute",
                            inset: 0,
                            zIndex: 3,
                            pointerEvents: "none",
                            overflow: "hidden",
                        }}
                    >
                        <motion.div
                            animate={animateOn ? { opacity: [0.18, 0.48, 0.24, 0.52, 0.18], scale: [0.95, 1.08, 0.98, 1.1, 0.95] } : { opacity: 0.22 }}
                            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
                            style={{
                                position: "absolute",
                                right: isCompact ? "24%" : "24%",
                                bottom: isCompact ? "18%" : "22%",
                                width: 280,
                                height: 230,
                                borderRadius: "50%",
                                background: "radial-gradient(circle, rgba(196,228,255,0.46) 0%, rgba(154,200,255,0.16) 50%, rgba(154,200,255,0) 76%)",
                                mixBlendMode: "screen",
                            }}
                        />
                        {[
                            { x: "54%", y: "26%", s: 2.2, d: 7.0, del: 0 },
                            { x: "64%", y: "40%", s: 2.8, d: 8.2, del: 0.9 },
                            { x: "72%", y: "22%", s: 2.0, d: 6.5, del: 1.7 },
                            { x: "81%", y: "52%", s: 2.6, d: 7.6, del: 0.5 },
                            { x: "68%", y: "66%", s: 2.4, d: 6.9, del: 1.3 },
                            { x: "88%", y: "34%", s: 2.0, d: 7.4, del: 2.1 },
                        ].map((m, idx) => (
                            <motion.span
                                key={"bm" + idx}
                                animate={animateOn ? { y: [0, -24, -36, 0], x: [0, 10, -6, 0], opacity: [0.1, 0.82, 0.1] } : { opacity: 0.2 }}
                                transition={{ duration: m.d, delay: m.del, repeat: Infinity, ease: "easeInOut" }}
                                style={{
                                    position: "absolute",
                                    left: m.x,
                                    top: m.y,
                                    width: m.s,
                                    height: m.s,
                                    borderRadius: "50%",
                                    backgroundColor: "#DCEEFF",
                                    boxShadow: "0 0 8px rgba(186, 224, 255, 0.8)",
                                }}
                            />
                        ))}
                    </div>

                    <div style={{ position: "relative", zIndex: 4, maxWidth: 860 }}>
                        <h2 style={{ margin: 0, fontSize: isCompact ? 64 : "clamp(76px, 9.5vw, 152px)", fontWeight: 700, lineHeight: 0.9, letterSpacing: "-0.03em", color: "#F7F7EE" }}>
                            {chapterTitle}
                        </h2>
                        <p
                            style={{
                                marginTop: isCompact ? 20 : 30,
                                marginBottom: 34,
                                maxWidth: 590,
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

                        <div
                            data-fx-tag={effectTagCatalog}
                            style={{
                                maxWidth: 560,
                                backgroundColor: "rgba(18, 16, 11, 0.92)",
                                border: "1px solid rgba(212, 175, 55, 0.34)",
                                padding: 18,
                            }}
                        >
                            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
                                {B2B_TIERS.map((t, idx) => (
                                    <button
                                        key={t.tier}
                                        type="button"
                                        onClick={() => setTierIdx(idx)}
                                        style={{
                                            border: idx === tierIdx ? "1px solid #F7F7EE" : "1px solid rgba(247,247,238,0.22)",
                                            backgroundColor: idx === tierIdx ? "#F7F7EE" : "transparent",
                                            color: idx === tierIdx ? "#292919" : "#F7F7EE",
                                            borderRadius: 9999,
                                            padding: "5px 12px",
                                            fontSize: 11,
                                            fontWeight: 700,
                                            cursor: "pointer",
                                        }}
                                    >
                                        {t.tier}
                                    </button>
                                ))}
                            </div>
                            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "baseline", marginBottom: 6 }}>
                                <span style={{ fontSize: 22, fontWeight: 700, color: "#FFD56B" }}>{curTier.discount}</span>
                                <span style={{ fontSize: 12, fontWeight: 700, color: "#F7F7EE" }}>{curTier.terms}</span>
                                <span style={{ fontSize: 11, color: "#909083" }}>{curTier.moq}</span>
                            </div>
                            <div style={{ fontSize: 13, lineHeight: 1.4, color: "rgba(247,247,238,0.8)" }}>{curTier.note}</div>
                        </div>
                    </div>
                </div>
            </div>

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
                    {B2B_CARDS.map((card, i) => (
                        <div
                            key={card.title}
                            style={{
                                padding: 14,
                                backgroundImage: oilSilkTexture ? `url(${oilSilkTexture})` : undefined,
                                backgroundSize: "cover",
                                backgroundPosition: i % 2 === 0 ? "20% 60%" : "82% 30%",
                                backgroundColor: "#292919",
                            }}
                        >
                            <div style={{ backgroundColor: "#FFFFFF", padding: 20, minHeight: 136 }}>
                                <div style={{ fontSize: 10, fontWeight: 700, color: "#909083", letterSpacing: "0.06em", marginBottom: 8 }}>{card.eyebrow}</div>
                                <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 6 }}>{card.title}</div>
                                <p style={{ margin: 0, fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 20, lineHeight: 1.08, color: "#5C5C4E" }}>{card.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div>
                    <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", color: "#909083", marginBottom: 16 }}>
                        MORE IN B2B · CHAPTER IX
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: isCompact ? "1fr" : "1fr 1fr", gap: "16px 34px", borderTop: "1px solid #DCDCD0", paddingTop: 20 }}>
                        {B2B_DIR.map((item) => (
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

B2BStage.defaultProps = {
    b2bImage: "./b2b-courtyard-clean-bg.webp",
    oilSilkTexture: "https://framerusercontent.com/images/CFvgVHEoCt7pzQdm0soRkMGYDw.jpg",
    chapterTitle: "B2B",
    leadText: "Wholesale commerce crafted with the exact polish, speed, and flexibility of your flagship store.",
    imageTagB2B: "[IMG-B2B-BG]",
    effectTagCatalog: "[FX-B2B-CATALOG]",
    enableMotion: true,
}

addPropertyControls(B2BStage, {
    b2bImage: { type: ControlType.Image, title: "Study 2D Art" },
    oilSilkTexture: { type: ControlType.Image, title: "Oil Silk BG" },
    chapterTitle: { type: ControlType.String, title: "Title", defaultValue: "B2B" },
    leadText: { type: ControlType.String, title: "Lead Quote", displayTextArea: true, defaultValue: "Wholesale commerce crafted with the exact polish, speed, and flexibility of your flagship store." },
    imageTagB2B: { type: ControlType.String, title: "Tag: B2B IMG", defaultValue: "[IMG-B2B-BG]" },
    effectTagCatalog: { type: ControlType.String, title: "Tag: Catalog FX", defaultValue: "[FX-B2B-CATALOG]" },
    enableMotion: { type: ControlType.Boolean, title: "2.5D Motion", defaultValue: true },
})
