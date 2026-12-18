import * as React from "react"
import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { addPropertyControls, ControlType, RenderTarget } from "../lib/framer-shim"
import { useInViewport } from "./useInViewport.tsx"

const NETWORK_CHANNELS = [
    { name: "Shop App Discovery", ctr: "+34%", roas: "4.8x", status: "Active · 142 SKUs", note: "Cross-brand recommendations matched to active sneaker & skate collectors." },
    { name: "Partner Storefronts", ctr: "+28%", roas: "5.2x", status: "Active · 38 boutiques", note: "Co-merchandised mvse decks placed seamlessly in curated lifestyle stores." },
    { name: "Creator Collabs", ctr: "+41%", roas: "6.1x", status: "Auto-payouts on", note: "Instant tiered commission settlements directly inside Shopify Admin." },
]

const MARKETING_CARDS = [
    {
        eyebrow: "CROSS-STORE DISCOVERY",
        title: "Shopify Product Network",
        desc: "Expand your catalog reach by surfacing products across complementary Shopify stores and the Shop app with zero upfront ad spend.",
    },
    {
        eyebrow: "PERFORMANCE",
        title: "Shop Campaigns ROAS guardrails",
        desc: "Set your target return on ad spend and pay only when verified shoppers convert — automatically tuned across seasonal drops.",
    },
    {
        eyebrow: "AUDIENCES",
        title: "Predictive buyer segments",
        desc: "Sync high-intent cohorts to Meta, Google, and TikTok with live conversion signals that keep acquisition costs lean.",
    },
    {
        eyebrow: "EMAIL & AUTOMATION",
        title: "Editorial campaign templates",
        desc: "Compose art-directed launch announcements with live inventory blocks that never promote sold-out sizes.",
    },
]

const MARKETING_DIR = [
    { title: "Shopify Collabs instant gifts", desc: "Ship seeded drop kits to creators in two clicks with automated tracking." },
    { title: "Multi-touch attribution models", desc: "Compare first-click, last-click, and linear revenue impact across channels." },
    { title: "Smart discount stacking rules", desc: "Protect contribution margins automatically when promos combine at cart." },
    { title: "Shop Cash boost scheduling", desc: "Time limited-window Shop Cash multipliers around flagship product launches." },
    { title: "SMS & email unified frequency caps", desc: "Prevent message fatigue automatically across automated flows and blasts." },
    { title: "Dynamic UTM campaign builder", desc: "Standardize tracking tags across every paid, social, and newsletter link." },
    { title: "Abandoned browse recovery", desc: "Trigger subtle art-led reminders when VIPs revisit high-ticket editions." },
    { title: "Global ad pixel diagnostics", desc: "Verify server-side event match quality across regions in real time." },
]

interface Props {
    marketingImage?: string
    oilSilkTexture?: string
    chapterTitle: string
    leadText: string
    imageTagMarketing?: string
    effectTagParallax?: string
    effectTagNetwork?: string
    enableMotion: boolean
    style?: React.CSSProperties
}

/**
 * Chapter V (#marketing) — Renaissance Pastoral Lake + Da Vinci Grid + Shopify Product Network + 6+6 Oil-Silk Cards
 * Tags: [IMG-MARKETING-BG], [FX-MARKETING-PARALLAX], [FX-PRODUCT-NETWORK], [FX-TORN-PAPER]
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight fixed
 */
export default function MarketingStage(props: Props) {
    const {
        marketingImage,
        oilSilkTexture,
        chapterTitle,
        leadText,
        imageTagMarketing = "[IMG-MARKETING-BG]",
        effectTagParallax = "[FX-MARKETING-PARALLAX]",
        effectTagNetwork = "[FX-PRODUCT-NETWORK]",
        enableMotion,
    } = props

    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const rootRef = useRef<HTMLDivElement>(null)
    const openerRef = useRef<HTMLDivElement>(null)
    const pinRef = useRef<HTMLDivElement>(null)
    const bgRef = useRef<HTMLDivElement>(null)
    const billRef = useRef<HTMLDivElement>(null)
    const inView = useInViewport(rootRef, "260px")
    const [activeNet, setActiveNet] = useState(0)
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
    const firstChar = leadText ? leadText.charAt(0) : "T"
    const restText = leadText ? leadText.slice(1) : ""
    const curNet = NETWORK_CHANNELS[activeNet] || NETWORK_CHANNELS[0]

    return (
        <div
            ref={rootRef}
            id="marketing"
            data-chapter-id="marketing"
            style={{
                position: "relative",
                width: "100%",
                height: "100%",
                backgroundColor: "#141D26",
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                overflow: "visible",
                ...props.style,
            }}
        >
            {/* PART A: DARK RENAISSANCE LAKE OPENER (pinned behind rising parchment) */}
            <div
                ref={openerRef}
                data-nav-theme="dark"
                data-fx-tag={effectTagParallax}
                onMouseMove={(e) => {
                    if (!animateOn) return
                    const r = e.currentTarget.getBoundingClientRect()
                    const mx = (e.clientX - r.left) / r.width - 0.5
                    const my = (e.clientY - r.top) / r.height - 0.5
                    if (bgRef.current) bgRef.current.style.transform = "translate3d(" + (-mx * 12).toFixed(1) + "px," + (-my * 7).toFixed(1) + "px,0)"
                    if (billRef.current) billRef.current.style.transform = "translate3d(" + (mx * 18).toFixed(1) + "px," + (my * 9).toFixed(1) + "px,0)"
                }}
                style={{ position: "relative", zIndex: 1, overflow: "visible" }}
            >
                <div
                    ref={pinRef}
                    style={{
                        position: isCanvas ? "relative" : "sticky", top: 0,
                        padding: isCompact ? "88px 20px 124px 20px" : "104px 48px 144px 268px",
                        minHeight: isCompact ? 680 : 760,
                        color: "#F7F7EE",
                        overflow: "hidden",
                    }}
                >
                    <div
                        ref={bgRef}
                        style={{ position: "absolute", inset: "-3%", transition: "transform 220ms ease-out" }}
                    >
                        <img decoding="async"
                            src={marketingImage}
                            alt="Renaissance alpine lake landscape with Da Vinci coordinate grid"
                            data-img-tag={imageTagMarketing}
                            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "74% 48%", display: "block" }}
                        />
                        <div
                            style={{
                                position: "absolute",
                                inset: 0,
                                background: "linear-gradient(90deg, rgba(14,22,30,0.84) 0%, rgba(14,22,30,0.44) 48%, rgba(14,22,30,0.08) 100%)",
                            }}
                        />
                        {/* [FX-MARKETING-STARS] Ambient twilight stars + shimmering lake water reflections */}
                        <div data-fx-tag="[FX-MARKETING-STARS]" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
                            {[
                                { x: "18%", y: "14%", s: 3, d: 0 },
                                { x: "32%", y: "9%", s: 2.5, d: 0.7 },
                                { x: "46%", y: "18%", s: 3.2, d: 1.4 },
                                { x: "58%", y: "12%", s: 2.2, d: 2.1 },
                                { x: "26%", y: "26%", s: 2, d: 0.9 },
                                { x: "41%", y: "29%", s: 2.5, d: 1.8 },
                            ].map((st, idx) => (
                                <motion.span
                                    key={idx}
                                    animate={animateOn ? { opacity: [0.2, 0.95, 0.2], scale: [0.8, 1.3, 0.8] } : undefined}
                                    transition={{ duration: 3.4 + idx * 0.45, delay: st.d, repeat: Infinity, ease: "easeInOut" }}
                                    style={{
                                        position: "absolute",
                                        left: st.x,
                                        top: st.y,
                                        width: st.s,
                                        height: st.s,
                                        borderRadius: "50%",
                                        backgroundColor: "#FFF7DC",
                                        boxShadow: "0 0 8px rgba(255,244,200,0.85)",
                                    }}
                                />
                            ))}
                            {/* Sunset lake water specular ripples [FX-MARKETING-LAKE-SHIMMER] */}
                            {[
                                { x: "24%", y: "74%", w: 68, d: 0.0 },
                                { x: "33%", y: "79%", w: 94, d: 0.9 },
                                { x: "18%", y: "83%", w: 54, d: 1.6 },
                                { x: "38%", y: "86%", w: 76, d: 0.5 },
                                { x: "28%", y: "91%", w: 86, d: 1.3 },
                            ].map((rp, i) => (
                                <motion.span
                                    key={"rp" + i}
                                    animate={animateOn ? { opacity: [0.08, 0.46, 0.08], scaleX: [0.85, 1.2, 0.85] } : { opacity: 0.14 }}
                                    transition={{ duration: 3.8 + i * 0.6, delay: rp.d, repeat: Infinity, ease: "easeInOut" }}
                                    style={{
                                        position: "absolute",
                                        left: rp.x,
                                        top: rp.y,
                                        width: rp.w,
                                        height: 2,
                                        borderRadius: 99,
                                        background: "linear-gradient(90deg, rgba(255,226,156,0) 0%, rgba(255,226,156,0.72) 50%, rgba(255,226,156,0) 100%)",
                                    }}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Layer 3 (SUBJECT): Separated 2.5D MVSE Billboard on clean AI Tuscan landscape [IMG-MARKETING-BILLBOARD][FX-MARKETING-BILLBOARD-MOTION] */}
                    {!isCompact && (
                        <div
                            ref={billRef}
                            data-img-tag="[IMG-MARKETING-BILLBOARD]"
                            data-fx-tag="[FX-MARKETING-BILLBOARD-MOTION]"
                            style={{
                                position: "absolute",
                                right: "4.5%",
                                top: "5.5%",
                                height: "72%",
                                zIndex: 3,
                                pointerEvents: "none",
                                transition: "transform 220ms ease-out",
                            }}
                        >
                            <motion.img
                                src="./marketing-billboard-fg.webp?v=2"
                                alt="Isolated 2.5D MVSE highway billboard with airborne skater"
                                decoding="async"
                                animate={animateOn ? { y: [0, -3, 0], rotate: [-0.3, 0.3, -0.3] } : { y: 0, rotate: 0 }}
                                transition={{ duration: 7.2, repeat: Infinity, ease: "easeInOut" }}
                                style={{
                                    height: "100%",
                                    width: "auto",
                                    display: "block",
                                    transformOrigin: "52% 96%",
                                    WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 84%, transparent 100%)",
                                    maskImage: "linear-gradient(to bottom, black 0%, black 84%, transparent 100%)",
                                    filter: "drop-shadow(0 18px 28px rgba(10,16,24,0.52))",
                                }}
                            />
                            {/* Warm twilight floodlight shimmer grazing the MVSE billboard */}
                            <motion.div
                                data-fx-tag="[FX-MARKETING-SPOTLIGHT]"
                                animate={animateOn ? { opacity: [0.14, 0.36, 0.14], scale: [0.97, 1.05, 0.97] } : { opacity: 0.18 }}
                                transition={{ duration: 6.4, repeat: Infinity, ease: "easeInOut" }}
                                style={{
                                    position: "absolute",
                                    inset: "0 0 38% 0",
                                    background: "radial-gradient(ellipse at 52% 48%, rgba(255,222,130,0.34) 0%, rgba(255,195,110,0.08) 54%, rgba(255,195,110,0) 76%)",
                                    mixBlendMode: "screen",
                                }}
                            />
                        </div>
                    )}

                    <div style={{ position: "relative", zIndex: 4, maxWidth: 880 }}>
                        <h2 style={{ margin: 0, fontSize: isCompact ? 64 : "clamp(76px, 9.5vw, 152px)", fontWeight: 700, lineHeight: 0.9, letterSpacing: "-0.03em", color: "#F7F7EE" }}>
                            {chapterTitle}
                        </h2>
                        <p
                            style={{
                                marginTop: isCompact ? 20 : 30,
                                marginBottom: 34,
                                maxWidth: 610,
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

                        {/* Interactive Shopify Product Network Spotlight */}
                        <div
                            data-fx-tag={effectTagNetwork}
                            style={{
                                maxWidth: 580,
                                backgroundColor: "rgba(12, 18, 24, 0.90)",
                                border: "1px solid rgba(247, 247, 238, 0.22)",
                                padding: isCompact ? 16 : 20,
                            }}
                        >
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, marginBottom: 12, flexWrap: "wrap" }}>
                                <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", color: "#FFD56B" }}>
                                    SHOPIFY PRODUCT NETWORK · LIVE REACH
                                </span>
                                <span style={{ fontSize: 11, fontWeight: 700, color: "#FF64AD" }}>{curNet.status}</span>
                            </div>
                            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
                                {NETWORK_CHANNELS.map((ch, idx) => {
                                    const active = idx === activeNet
                                    return (
                                        <button
                                            key={ch.name}
                                            type="button"
                                            onClick={() => setActiveNet(idx)}
                                            style={{
                                                border: active ? "1px solid #F7F7EE" : "1px solid rgba(247,247,238,0.26)",
                                                backgroundColor: active ? "#F7F7EE" : "transparent",
                                                color: active ? "#292919" : "#F7F7EE",
                                                borderRadius: 9999,
                                                padding: "5px 12px",
                                                fontSize: 11,
                                                fontWeight: 700,
                                                cursor: "pointer",
                                            }}
                                        >
                                            {ch.name}
                                        </button>
                                    )
                                })}
                            </div>
                            <div style={{ display: "flex", alignItems: "baseline", gap: 18, marginBottom: 6 }}>
                                <span style={{ fontSize: 28, fontWeight: 700, letterSpacing: "-0.03em" }}>{curNet.roas} ROAS</span>
                                <span style={{ fontSize: 13, fontWeight: 700, color: "#7CE8B2" }}>{curNet.ctr} discovery lift</span>
                            </div>
                            <div style={{ fontSize: 13, lineHeight: 1.4, color: "rgba(247,247,238,0.8)" }}>{curNet.note}</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* PART B: LIGHT PARCHMENT SHEET — wipes UP over Marketing & peels UP into Checkout */}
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

                {/* 4 Symmetric 6+6 Oil-Silk Framed Feature Cards */}
                <div style={{ display: "grid", gridTemplateColumns: isCompact ? "1fr" : "1fr 1fr", gap: 16 }}>
                    {MARKETING_CARDS.map((card, i) => (
                        <div
                            key={card.title}
                            style={{
                                position: "relative",
                                padding: 14,
                                backgroundImage: oilSilkTexture ? `url(${oilSilkTexture})` : undefined,
                                backgroundSize: "cover",
                                backgroundPosition: i % 2 === 0 ? "22% 35%" : "78% 65%",
                                backgroundColor: "#292919",
                            }}
                        >
                            <div style={{ backgroundColor: "#FFFFFF", padding: 20, minHeight: 138 }}>
                                <div style={{ fontSize: 10, fontWeight: 700, color: "#909083", letterSpacing: "0.06em", marginBottom: 8 }}>{card.eyebrow}</div>
                                <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 6, letterSpacing: "-0.02em" }}>{card.title}</div>
                                <p style={{ margin: 0, fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 20, lineHeight: 1.08, color: "#5C5C4E" }}>{card.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* 2-Column Compact Directory (8 items) */}
                <div>
                    <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", color: "#909083", marginBottom: 16 }}>
                        MORE IN MARKETING · CHAPTER V
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: isCompact ? "1fr" : "1fr 1fr", gap: "18px 34px", borderTop: "1px solid #DCDCD0", paddingTop: 20 }}>
                        {MARKETING_DIR.map((item) => (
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

MarketingStage.defaultProps = {
    marketingImage: "./marketing-landscape-clean-bg.webp",
    oilSilkTexture: "https://framerusercontent.com/images/CFvgVHEoCt7pzQdm0soRkMGYDw.jpg",
    chapterTitle: "Marketing",
    leadText: "Turn every storefront moment into high-converting discovery across channels and partner brands.",
    imageTagMarketing: "[IMG-MARKETING-BG]",
    effectTagParallax: "[FX-MARKETING-PARALLAX]",
    effectTagNetwork: "[FX-PRODUCT-NETWORK]",
    enableMotion: true,
}

addPropertyControls(MarketingStage, {
    marketingImage: { type: ControlType.Image, title: "Lake 2D Art" },
    oilSilkTexture: { type: ControlType.Image, title: "Oil Silk BG" },
    chapterTitle: { type: ControlType.String, title: "Title", defaultValue: "Marketing" },
    leadText: { type: ControlType.String, title: "Lead Quote", displayTextArea: true, defaultValue: "Turn every storefront moment into high-converting discovery across channels and partner brands." },
    imageTagMarketing: { type: ControlType.String, title: "Tag: Marketing IMG", defaultValue: "[IMG-MARKETING-BG]" },
    effectTagParallax: { type: ControlType.String, title: "Tag: Parallax FX", defaultValue: "[FX-MARKETING-PARALLAX]" },
    effectTagNetwork: { type: ControlType.String, title: "Tag: Network FX", defaultValue: "[FX-PRODUCT-NETWORK]" },
    enableMotion: { type: ControlType.Boolean, title: "2.5D Motion", defaultValue: true },
})
