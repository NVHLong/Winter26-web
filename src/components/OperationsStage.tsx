import * as React from "react"
import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { addPropertyControls, ControlType, RenderTarget } from "../lib/framer-shim"
import { useInViewport } from "./useInViewport.tsx"

const FLOW_TRIGGERS = [
    { name: "Low-Stock Restock", trigger: "Inventory < 12 units", action: "Draft supplier PO & alert Slack #ops", saved: "4.2 hrs/wk" },
    { name: "VIP Tagging", trigger: "Lifetime spend > $500", action: "Assign Renaissance Collector tier + free express", saved: "100% automated" },
    { name: "Fraud Hold Guard", trigger: "High risk score", action: "Hold fulfillment & queue manual review", saved: "Zero chargebacks" },
]

const OPS_CARDS = [
    { eyebrow: "AUTOMATION", title: "Shopify Flow visual logic", desc: "Orchestrate multi-branch fulfillment, tagging, and ERP webhooks without touching server code." },
    { eyebrow: "INVENTORY", title: "Smart multi-location routing", desc: "Split orders across warehouses and retail stores to minimize split parcels and shipping zones." },
    { eyebrow: "RETURNS", title: "Self-serve exchange studio", desc: "Convert size swaps into instant exchanges and store credit before a refund ever leaves your balance." },
]

const OPS_DIR = [
    { title: "Bulk metafield spreadsheet editor", desc: "Edit 10,000+ SKU specs, materials, and care instructions with inline validation." },
    { title: "Inventory transfers v2", desc: "Track partial inbound shipments and barcode-scanned bin counts across warehouses." },
    { title: "Automated draft order reminders", desc: "Nudge pending invoice buyers cleanly before reserved stock releases." },
    { title: "Unified return rules engine", desc: "Apply per-collection return windows, restocking fees, and final-sale guards." },
    { title: "Store credit native ledger", desc: "Issue instant refundable or promo store credit tied directly to customer profiles." },
    { title: "Custom fulfillment holds", desc: "Pause engraving or bespoke assembly orders until studio QA approves." },
    { title: "Granular staff permissions", desc: "Scope catalog, finance, and regional location access by role template." },
    { title: "Real-time webhook health monitor", desc: "Inspect delivery latency, automatic retries, and dead-letter payloads." },
    { title: "Barcode & QR shelf labels", desc: "Print thermal SKU tags directly from Shopify Admin or POS." },
    { title: "Order timeline audit trail", desc: "Trace every edit, refund, and carrier handoff with millisecond timestamps." },
    { title: "Multi-entity catalog sync", desc: "Mirror core product master data across regional flagship stores." },
    { title: "Scheduled product launches", desc: "Coordinate price lists, tags, and channel visibility to the exact second." },
]

interface Props {
    cosmosImage?: string
    oilSilkTexture?: string
    chapterTitle: string
    leadText: string
    imageTagOps?: string
    effectTagCosmos?: string
    enableMotion: boolean
    style?: React.CSSProperties
}

/**
 * Chapter VII (#operations) — Deep Nocturnal Observatory + Armillary Sphere + 4+4+4 Grid + 12-Item Compact Directory
 * Tags: [IMG-COSMOS-OPS-BG], [FX-OPS-COSMOS], [FX-TORN-PAPER]
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight fixed
 */
export default function OperationsStage(props: Props) {
    const {
        cosmosImage,
        oilSilkTexture,
        chapterTitle,
        leadText,
        imageTagOps = "[IMG-COSMOS-OPS-BG]",
        effectTagCosmos = "[FX-OPS-COSMOS]",
        enableMotion,
    } = props

    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const rootRef = useRef<HTMLDivElement>(null)
    const openerRef = useRef<HTMLDivElement>(null)
    const pinRef = useRef<HTMLDivElement>(null)
    const bgRef = useRef<HTMLDivElement>(null)
    const sphereRef = useRef<HTMLDivElement>(null)
    const inView = useInViewport(rootRef, "260px")
    const [flowIdx, setFlowIdx] = useState(0)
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
    const firstChar = leadText ? leadText.charAt(0) : "R"
    const restText = leadText ? leadText.slice(1) : ""
    const curFlow = FLOW_TRIGGERS[flowIdx] || FLOW_TRIGGERS[0]

    return (
        <div
            ref={rootRef}
            id="operations"
            data-chapter-id="operations"
            style={{
                position: "relative",
                width: "100%",
                height: "100%",
                backgroundColor: "#05080D",
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                overflow: "visible",
                ...props.style,
            }}
        >
            {/* PART A: DEEP NOCTURNAL COSMOS OPENER */}
            <div
                ref={openerRef}
                data-nav-theme="dark"
                data-fx-tag={effectTagCosmos}
                onMouseMove={(e) => {
                    if (!animateOn) return
                    const r = e.currentTarget.getBoundingClientRect()
                    const mx = (e.clientX - r.left) / r.width - 0.5
                    const my = (e.clientY - r.top) / r.height - 0.5
                    if (bgRef.current) bgRef.current.style.transform = "translate3d(" + (-mx * 10).toFixed(1) + "px," + (-my * 6).toFixed(1) + "px,0)"
                    if (sphereRef.current) sphereRef.current.style.transform = "translate3d(" + (mx * 16).toFixed(1) + "px," + (my * 10).toFixed(1) + "px,0)"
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
                        {/* 3-Layer Geometrically Accurate Armillary Stage:
                            1) Stationary outer meridian ring, back horizon arc, brass pedestal & stone balustrade
                            2) 3 cleanly separated, non-overlapping concentric antique-brass gimbal rings + painted central orb
                            3) Stationary front horizon equatorial band passing IN FRONT of the rotating inner rings */}
                        <svg
                            viewBox="0 0 1344 756"
                            preserveAspectRatio="xMaxYMid slice"
                            data-img-tag={imageTagOps}
                            aria-label="Deep obsidian starry cosmos with antique brass armillary sphere"
                            style={{ width: "100%", height: "100%", display: "block" }}
                        >
                            <defs>
                                <clipPath id="ops-inner-cavity">
                                    <circle cx="992" cy="354" r="226" />
                                </clipPath>
                                {/* World-space antique brass lighting (top-left lit, bottom-right shaded — matches painting) */}
                                <linearGradient id="ops-brass-body" gradientUnits="userSpaceOnUse" x1="780" y1="150" x2="1200" y2="560">
                                    <stop offset="0%" stopColor="#E6C270" />
                                    <stop offset="28%" stopColor="#B68A41" />
                                    <stop offset="65%" stopColor="#775522" />
                                    <stop offset="100%" stopColor="#463012" />
                                </linearGradient>
                                <linearGradient id="ops-brass-hi" gradientUnits="userSpaceOnUse" x1="790" y1="160" x2="1190" y2="550">
                                    <stop offset="0%" stopColor="#F8DF9C" stopOpacity="0.82" />
                                    <stop offset="45%" stopColor="#C99D4E" stopOpacity="0.35" />
                                    <stop offset="100%" stopColor="#5C4018" stopOpacity="0.18" />
                                </linearGradient>
                            </defs>

                            {/* Layer 1: Stationary outer brass shell, pedestal, balustrade & starry sky */}
                            <image href="./ops-frame-only-bg.webp" x="0" y="0" width="1344" height="756" />

                            {/* Layer 2: Clean concentric non-overlapping inner gimbal rings + painted central orb */}
                            <g clipPath="url(#ops-inner-cavity)">
                                {/* Ring 1 (Outer inner gimbal, r=198 — 24px clean clearance inside stationary outer ring) */}
                                <g>
                                    {animateOn && (
                                        <animateTransform
                                            attributeName="transform"
                                            type="rotate"
                                            from="0 992 354"
                                            to="360 992 354"
                                            dur="26s"
                                            repeatCount="indefinite"
                                        />
                                    )}
                                    <circle cx="992" cy="354" r="198" fill="none" stroke="#241708" strokeWidth="14" strokeOpacity="0.72" />
                                    <circle cx="992" cy="354" r="198" fill="none" stroke="url(#ops-brass-body)" strokeWidth="11" />
                                    <circle cx="992" cy="354" r="201" fill="none" stroke="url(#ops-brass-hi)" strokeWidth="1.2" />
                                    {/* Engraved degree ticks */}
                                    <circle cx="992" cy="354" r="198" fill="none" stroke="#2A1C0A" strokeWidth="6" strokeDasharray="1.8 12" strokeOpacity="0.62" />
                                    {/* Two opposite brass pivot studs + golden index markers */}
                                    <circle cx="992" cy="156" r="5.5" fill="#F2CF7B" stroke="#2B1C09" strokeWidth="1.4" />
                                    <circle cx="992" cy="552" r="5.5" fill="#C49645" stroke="#2B1C09" strokeWidth="1.4" />
                                    <circle cx="794" cy="354" r="3.4" fill="#E8C26E" stroke="#2B1C09" strokeWidth="1" />
                                    <circle cx="1190" cy="354" r="3.4" fill="#9E7330" stroke="#2B1C09" strokeWidth="1" />
                                </g>

                                {/* Ring 2 (Middle elliptical gimbal, rx=162 ry=132 — guaranteed non-overlapping with Ring 1 & Ring 3) */}
                                <g>
                                    {animateOn && (
                                        <animateTransform
                                            attributeName="transform"
                                            type="rotate"
                                            from="360 992 354"
                                            to="0 992 354"
                                            dur="18s"
                                            repeatCount="indefinite"
                                        />
                                    )}
                                    <ellipse cx="992" cy="354" rx="162" ry="132" fill="none" stroke="#241708" strokeWidth="12" strokeOpacity="0.7" />
                                    <ellipse cx="992" cy="354" rx="162" ry="132" fill="none" stroke="url(#ops-brass-body)" strokeWidth="9.5" />
                                    <ellipse cx="992" cy="354" rx="164" ry="134" fill="none" stroke="url(#ops-brass-hi)" strokeWidth="1" />
                                    <ellipse cx="992" cy="354" rx="162" ry="132" fill="none" stroke="#2A1C0A" strokeWidth="5" strokeDasharray="1.5 10" strokeOpacity="0.58" />
                                    {/* Delicate hairline celestial meridian wire + brass orbital node */}
                                    <ellipse cx="992" cy="354" rx="146" ry="118" fill="none" stroke="#E8C97E" strokeWidth="0.85" strokeOpacity="0.38" />
                                    <circle cx="1154" cy="354" r="4.5" fill="#F2CF7B" stroke="#2B1C09" strokeWidth="1.2" />
                                    <circle cx="830" cy="354" r="4.5" fill="#B68A41" stroke="#2B1C09" strokeWidth="1.2" />
                                </g>

                                {/* Ring 3 (Innermost clockwork ring, r=86 + 4 slender brass spokes holding the central orb) */}
                                <g>
                                    {animateOn && (
                                        <animateTransform
                                            attributeName="transform"
                                            type="rotate"
                                            from="0 992 354"
                                            to="360 992 354"
                                            dur="14s"
                                            repeatCount="indefinite"
                                        />
                                    )}
                                    {/* 4 slender radial brass spokes connecting Ring 3 to the central orb */}
                                    <line x1="992" y1="270" x2="992" y2="438" stroke="url(#ops-brass-body)" strokeWidth="2.8" strokeOpacity="0.92" />
                                    <line x1="908" y1="354" x2="1076" y2="354" stroke="url(#ops-brass-body)" strokeWidth="2.8" strokeOpacity="0.92" />
                                    <circle cx="992" cy="354" r="86" fill="none" stroke="#241708" strokeWidth="10" strokeOpacity="0.72" />
                                    <circle cx="992" cy="354" r="86" fill="none" stroke="url(#ops-brass-body)" strokeWidth="7.8" />
                                    <circle cx="992" cy="354" r="88" fill="none" stroke="url(#ops-brass-hi)" strokeWidth="0.9" />
                                    <circle cx="992" cy="354" r="86" fill="none" stroke="#2A1C0A" strokeWidth="4" strokeDasharray="1.4 8" strokeOpacity="0.58" />
                                </g>

                                {/* Real oil-painted central antique brass orb cropped 1:1 from original painting */}
                                <image href="./ops-center-orb.webp" x="942" y="304" width="100" height="100" />
                            </g>

                            {/* Layer 3: Stationary front equatorial brass band overlapping the rotating inner rings */}
                            <image href="./ops-horizon-front.webp" x="0" y="0" width="1344" height="756" />
                        </svg>
                        <div
                            style={{
                                position: "absolute",
                                inset: 0,
                                background: "linear-gradient(90deg, rgba(5,8,13,0.88) 0%, rgba(5,8,13,0.48) 54%, rgba(5,8,13,0.12) 100%)",
                            }}
                        />
                    </div>

                    {/* [FX-OPS-ORBITAL-RINGS] Warm antique brass ambient aura + twinkling stars on parallax plane */}
                    <div
                        ref={sphereRef}
                        data-fx-tag="[FX-OPS-ORBITAL-RINGS]"
                        style={{
                            position: "absolute",
                            inset: 0,
                            zIndex: 2,
                            pointerEvents: "none",
                            overflow: "hidden",
                            transition: "transform 220ms ease-out",
                        }}
                    >
                        {/* Warm antique brass ambient glow */}
                        <motion.div
                            animate={animateOn ? { opacity: [0.14, 0.30, 0.14], scale: [0.96, 1.04, 0.96] } : { opacity: 0.18 }}
                            transition={{ duration: 6.8, repeat: Infinity, ease: "easeInOut" }}
                            style={{
                                position: "absolute",
                                right: isCompact ? "2%" : "6%",
                                top: isCompact ? "12%" : "8%",
                                width: isCompact ? 320 : 480,
                                height: isCompact ? 320 : 480,
                                borderRadius: "50%",
                                background: "radial-gradient(circle, rgba(246,198,104,0.28) 0%, rgba(214,158,64,0.08) 48%, rgba(214,158,64,0) 74%)",
                                mixBlendMode: "screen",
                            }}
                        />

                        {/* Twinkling starfield dots */}
                        {[
                            { x: "14%", y: "18%", s: 2.5, d: 0 },
                            { x: "28%", y: "12%", s: 2.0, d: 0.9 },
                            { x: "44%", y: "20%", s: 3.0, d: 1.6 },
                            { x: "56%", y: "11%", s: 2.2, d: 0.4 },
                            { x: "38%", y: "74%", s: 2.4, d: 2.1 },
                            { x: "52%", y: "68%", s: 2.0, d: 1.2 },
                        ].map((st, idx) => (
                            <motion.span
                                key={idx}
                                animate={animateOn ? { opacity: [0.15, 0.95, 0.15], scale: [0.75, 1.35, 0.75] } : { opacity: 0.3 }}
                                transition={{ duration: 3.2 + idx * 0.5, delay: st.d, repeat: Infinity, ease: "easeInOut" }}
                                style={{
                                    position: "absolute",
                                    left: st.x,
                                    top: st.y,
                                    width: st.s,
                                    height: st.s,
                                    borderRadius: "50%",
                                    backgroundColor: "#FFF5D6",
                                    boxShadow: "0 0 8px rgba(255,224,148,0.8)",
                                }}
                            />
                        ))}
                    </div>

                    <div style={{ position: "relative", zIndex: 4, maxWidth: 880 }}>
                        <h2 style={{ margin: 0, fontSize: isCompact ? 56 : "clamp(72px, 9.2vw, 148px)", fontWeight: 700, lineHeight: 0.9, letterSpacing: "-0.03em", color: "#F7F7EE" }}>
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

                        {/* Interactive Flow Automation Strip */}
                        <div
                            style={{
                                maxWidth: 580,
                                backgroundColor: "rgba(9, 13, 20, 0.92)",
                                border: "1px solid rgba(212, 175, 55, 0.35)",
                                padding: 18,
                            }}
                        >
                            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
                                {FLOW_TRIGGERS.map((f, idx) => (
                                    <button
                                        key={f.name}
                                        type="button"
                                        onClick={() => setFlowIdx(idx)}
                                        style={{
                                            border: idx === flowIdx ? "1px solid #D4AF37" : "1px solid rgba(247,247,238,0.22)",
                                            backgroundColor: idx === flowIdx ? "#D4AF37" : "transparent",
                                            color: idx === flowIdx ? "#11120E" : "#F7F7EE",
                                            borderRadius: 9999,
                                            padding: "5px 12px",
                                            fontSize: 11,
                                            fontWeight: 700,
                                            cursor: "pointer",
                                        }}
                                    >
                                        {f.name}
                                    </button>
                                ))}
                            </div>
                            <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", fontSize: 12 }}>
                                <span style={{ padding: "4px 8px", backgroundColor: "rgba(247,247,238,0.1)", color: "#F7F7EE", fontWeight: 700 }}>WHEN: {curFlow.trigger}</span>
                                <span style={{ color: "#D4AF37" }}>→</span>
                                <span style={{ color: "rgba(247,247,238,0.88)" }}>{curFlow.action}</span>
                            </div>
                            <div style={{ marginTop: 10, fontSize: 11, fontWeight: 700, color: "#7CE8B2" }}>Impact: {curFlow.saved}</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* PART B: LIGHT PARCHMENT SHEET (4+4+4 Grid + 12-item Compact Directory) */}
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

                {/* 4 + 4 + 4 Symmetric 3-Column Feature Cards */}
                <div style={{ display: "grid", gridTemplateColumns: isCompact ? "1fr" : "1fr 1fr 1fr", gap: 14 }}>
                    {OPS_CARDS.map((card, i) => (
                        <div
                            key={card.title}
                            style={{
                                padding: 12,
                                backgroundImage: oilSilkTexture ? `url(${oilSilkTexture})` : undefined,
                                backgroundSize: "cover",
                                backgroundPosition: i === 0 ? "15% 25%" : i === 1 ? "52% 55%" : "85% 75%",
                                backgroundColor: "#292919",
                            }}
                        >
                            <div style={{ backgroundColor: "#FFFFFF", padding: 18, minHeight: 152 }}>
                                <div style={{ fontSize: 10, fontWeight: 700, color: "#909083", letterSpacing: "0.06em", marginBottom: 8 }}>{card.eyebrow}</div>
                                <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 6, letterSpacing: "-0.02em" }}>{card.title}</div>
                                <p style={{ margin: 0, fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 19, lineHeight: 1.08, color: "#5C5C4E" }}>{card.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* 12-Item Compact 2-Column Directory */}
                <div>
                    <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", color: "#909083", marginBottom: 16 }}>
                        MORE IN OPERATIONS · CHAPTER VII
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: isCompact ? "1fr" : "1fr 1fr", gap: "16px 34px", borderTop: "1px solid #DCDCD0", paddingTop: 20 }}>
                        {OPS_DIR.map((item) => (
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

OperationsStage.defaultProps = {
    cosmosImage: "https://framerusercontent.com/images/Ii14O4uqGJ9MlloJZCLrNSmdd7o.jpg",
    oilSilkTexture: "https://framerusercontent.com/images/CFvgVHEoCt7pzQdm0soRkMGYDw.jpg",
    chapterTitle: "Operations",
    leadText: "Run complex inventory, routing, and back-office choreography with clockwork precision.",
    imageTagOps: "[IMG-COSMOS-OPS-BG]",
    effectTagCosmos: "[FX-OPS-COSMOS]",
    enableMotion: true,
}

addPropertyControls(OperationsStage, {
    cosmosImage: { type: ControlType.Image, title: "Cosmos 2D Art" },
    oilSilkTexture: { type: ControlType.Image, title: "Oil Silk BG" },
    chapterTitle: { type: ControlType.String, title: "Title", defaultValue: "Operations" },
    leadText: { type: ControlType.String, title: "Lead Quote", displayTextArea: true, defaultValue: "Run complex inventory, routing, and back-office choreography with clockwork precision." },
    imageTagOps: { type: ControlType.String, title: "Tag: Cosmos IMG", defaultValue: "[IMG-COSMOS-OPS-BG]" },
    effectTagCosmos: { type: ControlType.String, title: "Tag: Cosmos FX", defaultValue: "[FX-OPS-COSMOS]" },
    enableMotion: { type: ControlType.Boolean, title: "2.5D Motion", defaultValue: true },
})
