import * as React from "react"
import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { addPropertyControls, ControlType, RenderTarget } from "../lib/framer-shim"

const ORBIT_CSS = "@keyframes sidekickOrbit3D { 0% { offset-distance: 0%; z-index: 5; transform: scale(1.18); opacity: 1; } 49% { z-index: 5; transform: scale(0.95); opacity: 0.92; } 50% { offset-distance: 50%; z-index: 2; transform: scale(0.74); opacity: 0.45; } 95% { z-index: 2; transform: scale(0.92); opacity: 0.75; } 100% { offset-distance: 100%; z-index: 5; transform: scale(1.18); opacity: 1; } }"

const PULSE_CARDS = [
    {
        tag: "INVENTORY",
        dot: "#FF2A85",
        title: "Restock mvse Deck",
        metric: "+34% velocity",
        spark: "M2 20 L14 17 L26 14 L38 15 L50 8 L62 4",
        baseRot: -12,
        baseX: -28,
        baseY: 16,
    },
    {
        tag: "CAMPAIGN",
        dot: "#6D28D9",
        title: "Winter ’26 Drop",
        metric: "3 VIP segments",
        spark: "M2 18 L14 14 L26 16 L38 10 L50 7 L62 5",
        baseRot: -6,
        baseX: -12,
        baseY: 6,
    },
    {
        tag: "CONVERSION",
        dot: "#D4AF37",
        title: "Shop Pay Express",
        metric: "4.2% (+18%)",
        spark: "M2 21 L14 19 L26 15 L38 11 L50 6 L62 3",
        baseRot: 0,
        baseX: 0,
        baseY: 0,
    },
    {
        tag: "MARGIN",
        dot: "#134E4A",
        title: "Bundle Trucks",
        metric: "+$18.40 AOV",
        spark: "M2 19 L14 16 L26 17 L38 12 L50 9 L62 4",
        baseRot: 6,
        baseX: 12,
        baseY: 6,
    },
    {
        tag: "MARKETS",
        dot: "#8B1E24",
        title: "EU & JP Pricing",
        metric: "12 locales live",
        spark: "M2 22 L14 18 L26 14 L38 13 L50 7 L62 2",
        baseRot: 12,
        baseX: 28,
        baseY: 16,
    },
]

interface Props {
    cosmosImage?: string
    scholarCutoutImage?: string
    chapterTitle: string
    leadText: string
    ctaLabel: string
    enableMotion: boolean
    imageTagCosmos?: string
    imageTagScholar?: string
    effectTagOrbit?: string
    effectTagPulseFan?: string
    effectTagTornPaper?: string
    style?: React.CSSProperties
}

/**
 * Block 2 (#sidekick) v2 — Cutout Masked Scholar + True Front/Back CSS Orbiting Stars + 5-Card Scroll Pulse Fan
 * Tags: [IMG-SIDEKICK-COSMOS], [IMG-SIDEKICK-SCHOLAR], [FX-COSMOS-ORBIT], [FX-PULSE-FAN], [FX-TORN-PAPER]
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight fixed
 */
export default function SidekickStage(props: Props) {
    const {
        cosmosImage,
        scholarCutoutImage,
        chapterTitle,
        leadText,
        ctaLabel,
        enableMotion,
        imageTagCosmos = "[IMG-SIDEKICK-COSMOS]",
        imageTagScholar = "[IMG-SIDEKICK-SCHOLAR]",
        effectTagOrbit = "[FX-COSMOS-ORBIT]",
        effectTagPulseFan = "[FX-PULSE-FAN]",
        effectTagTornPaper = "[FX-TORN-PAPER]",
    } = props

    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const rootRef = useRef<HTMLDivElement>(null)
    const [mouse, setMouse] = useState({ x: 0, y: 0 })
    const [fanProgress, setFanProgress] = useState(1)
    const [hoveredCard, setHoveredCard] = useState<number | null>(null)
    const [isCompact, setIsCompact] = useState(false)

    useEffect(() => {
        const updateWidth = () => {
            const w = rootRef.current?.offsetWidth || (typeof window !== "undefined" ? window.innerWidth : 1200)
            setIsCompact(w < 760)
        }
        updateWidth()
        if (typeof window !== "undefined") {
            window.addEventListener("resize", updateWidth)
            return () => window.removeEventListener("resize", updateWidth)
        }
    }, [])

    useEffect(() => {
        if (isCanvas || typeof window === "undefined") return
        const onScroll = () => {
            if (!rootRef.current) return
            const rect = rootRef.current.getBoundingClientRect()
            const vh = window.innerHeight || 900
            const raw = (vh - rect.top) / (vh * 0.95)
            setFanProgress(Math.min(Math.max(raw, 0), 1))
        }
        onScroll()
        window.addEventListener("scroll", onScroll, { passive: true })
        return () => window.removeEventListener("scroll", onScroll)
    }, [isCanvas])

    const animateOn = enableMotion && !isCanvas
    const firstChar = leadText ? leadText.charAt(0) : "S"
    const restText = leadText ? leadText.slice(1) : ""
    const spread = isCanvas ? 1 : 0.25 + fanProgress * 0.75

    return (
        <div
            ref={rootRef}
            onMouseMove={(e) => {
                if (!animateOn) return
                const r = e.currentTarget.getBoundingClientRect()
                setMouse({
                    x: (e.clientX - r.left) / r.width - 0.5,
                    y: (e.clientY - r.top) / r.height - 0.5,
                })
            }}
            style={{
                position: "relative",
                width: "100%",
                height: "100%",
                minHeight: 780,
                backgroundColor: "#05080D",
                color: "#F7F7EE",
                overflow: "hidden",
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                ...props.style,
            }}
        >
            <style>{ORBIT_CSS}</style>

                        {/* Layer 1: Pure Starry Nocturnal Cosmos Backdrop (zero ghost subject) */}
            <motion.div
                animate={{
                    x: animateOn ? mouse.x * -14 : 0,
                    y: animateOn ? mouse.y * -10 : 0,
                    scale: animateOn ? [1.02, 1.05, 1.02] : 1.02,
                }}
                transition={{
                    scale: { duration: 14, repeat: Infinity, ease: "easeInOut" },
                    x: { type: "spring", stiffness: 55, damping: 22 },
                    y: { type: "spring", stiffness: 55, damping: 22 },
                }}
                style={{
                    position: "absolute",
                    inset: "-4%",
                    zIndex: 1,
                    background:
                        "radial-gradient(circle at 74% 58%, rgba(109, 40, 217, 0.28) 0%, rgba(28, 18, 48, 0.36) 28%, rgba(5, 8, 13, 0.96) 66%, #05080D 100%)",
                }}
            >
                <svg
                    viewBox="0 0 1440 900"
                    preserveAspectRatio="xMidYMid slice"
                    data-img-tag={imageTagCosmos}
                    style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.72 }}
                >
                    <g stroke="#FFD88A" strokeOpacity="0.22" fill="none" strokeWidth="0.7">
                        <circle cx="960" cy="480" r="360" />
                        <circle cx="960" cy="480" r="520" strokeDasharray="4 10" />
                        <circle cx="240" cy="180" r="280" strokeOpacity="0.14" />
                        <line x1="0" y1="220" x2="1440" y2="620" strokeOpacity="0.14" />
                        <line x1="960" y1="0" x2="960" y2="900" strokeOpacity="0.16" />
                    </g>
                    {[
                        [110, 120, 1.8], [240, 80, 1.1], [380, 190, 1.5], [520, 95, 2.0], [680, 160, 1.2],
                        [820, 75, 1.6], [1040, 130, 2.2], [1190, 90, 1.4], [1320, 180, 1.8], [160, 340, 1.2],
                        [410, 420, 1.4], [610, 310, 1.9], [770, 250, 1.1], [1260, 320, 1.7], [1370, 450, 1.3],
                        [190, 560, 1.5], [330, 650, 1.2], [580, 520, 1.4], [1120, 240, 2.1], [1280, 610, 1.5],
                        [880, 150, 1.3], [710, 420, 1.1], [460, 270, 1.6], [1010, 70, 1.4], [1390, 260, 1.9],
                    ].map(([cx, cy, r], idx) => (
                        <circle key={idx} cx={cx} cy={cy} r={r} fill="#FFF3C4" fillOpacity={idx % 3 === 0 ? 0.88 : 0.48} />
                    ))}
                </svg>
            </motion.div>

            {/* Layer 2, 3, 5: Back Ring + Isolated Cutout Scholar + Front/Back Orbiting Star Orbs */}
            <div
                data-fx-tag={effectTagOrbit}
                style={{
                    position: "absolute",
                    right: isCompact ? "-12%" : "2%",
                    bottom: isCompact ? "18%" : "2%",
                    width: isCompact ? 340 : 540,
                    height: isCompact ? 340 : 540,
                    pointerEvents: "none",
                }}
            >
                <svg
                    viewBox="0 0 540 540"
                    style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 2, opacity: 0.36 }}
                >
                    <ellipse
                        cx="270" cy="270" rx="245" ry="96"
                        fill="none" stroke="#FFD88A" strokeWidth="1" strokeDasharray="5 9"
                        transform="rotate(-18 270 270)"
                    />
                    <circle cx="270" cy="270" r="215" fill="none" stroke="#F7F7EE" strokeOpacity="0.22" strokeWidth="0.7" />
                </svg>

                {scholarCutoutImage && (
                    <motion.div
                        animate={
                            animateOn
                                ? { y: [0, -10, 0], x: mouse.x * 18 }
                                : undefined
                        }
                        transition={{
                            y: { duration: 6.2, repeat: Infinity, ease: "easeInOut" },
                            x: { type: "spring", stiffness: 65, damping: 20 },
                        }}
                        style={{
                            position: "absolute",
                            left: "6%",
                            right: "4%",
                            bottom: 0,
                            zIndex: 3,
                        }}
                    >
                        <img
                            src={scholarCutoutImage}
                            alt="Masked Renaissance scholar holding laptop and brass armillary sphere"
                            data-img-tag={imageTagScholar}
                            style={{
                                width: "100%",
                                height: "auto",
                                display: "block",
                                filter: "drop-shadow(0 28px 46px rgba(0,0,0,0.72))",
                            }}
                        />
                    </motion.div>
                )}

                {animateOn && (
                    <>
                        <div
                            style={{
                                position: "absolute",
                                top: 0,
                                left: 0,
                                width: 12,
                                height: 12,
                                borderRadius: "50%",
                                background: "radial-gradient(circle, #FFF7D6 0%, #FFB84D 55%, rgba(255,140,0,0) 100%)",
                                boxShadow: "0 0 18px 5px rgba(255, 195, 85, 0.85)",
                                offsetPath: "path('M 35 335 A 245 96 -18 1 0 505 205 A 245 96 -18 1 0 35 335')",
                                animation: "sidekickOrbit3D 9s linear infinite",
                            }}
                        />
                        <div
                            style={{
                                position: "absolute",
                                top: 0,
                                left: 0,
                                width: 9,
                                height: 9,
                                borderRadius: "50%",
                                background: "radial-gradient(circle, #FFFFFF 0%, #C084FC 60%, rgba(109,40,217,0) 100%)",
                                boxShadow: "0 0 16px 4px rgba(192, 132, 252, 0.85)",
                                offsetPath: "path('M 35 335 A 245 96 -18 1 0 505 205 A 245 96 -18 1 0 35 335')",
                                animation: "sidekickOrbit3D 9s linear -4.5s infinite",
                            }}
                        />
                    </>
                )}
            </div>

            {/* Content Column */}
            <div
                style={{
                    position: "relative",
                    zIndex: 6,
                    padding: isCompact ? "36px 20px 88px 20px" : "54px 48px 104px 268px",
                    maxWidth: 1320,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    height: "100%",
                }}
            >
                <div>
                    <h2
                        style={{
                            margin: 0,
                            fontSize: isCompact ? 68 : "clamp(72px, 9.5vw, 154px)",
                            fontWeight: 700,
                            lineHeight: 0.9,
                            letterSpacing: "-0.03em",
                            color: "#F7F7EE",
                        }}
                    >
                        {chapterTitle}
                    </h2>

                    <p
                        style={{
                            marginTop: isCompact ? 22 : 34,
                            marginBottom: 24,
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

                    <a
                        href="#sidekick-details"
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 8,
                            height: 34,
                            padding: "0 16px",
                            borderRadius: 9999,
                            border: "1px solid rgba(247, 247, 238, 0.35)",
                            backgroundColor: "rgba(247, 247, 238, 0.08)",
                            color: "#F7F7EE",
                            fontSize: 12,
                            fontWeight: 700,
                            textDecoration: "none",
                        }}
                    >
                        <span>▶</span>
                        <span>{ctaLabel}</span>
                    </a>
                </div>

                {/* 5-Card Scroll-Linked Fanned Sidekick Pulse Deck */}
                <div
                    data-fx-tag={effectTagPulseFan}
                    style={{
                        display: "flex",
                        flexWrap: "nowrap",
                        overflowX: isCompact ? "auto" : "visible",
                        alignItems: "flex-end",
                        gap: isCompact ? 10 : 0,
                        marginTop: isCompact ? 28 : 44,
                        paddingBottom: 6,
                    }}
                >
                    {PULSE_CARDS.map((card, i) => {
                        const isHov = hoveredCard === i
                        const rot = isCompact ? 0 : card.baseRot * spread
                        const tx = isCompact ? 0 : card.baseX * spread
                        const ty = isCompact ? 0 : card.baseY * spread
                        return (
                            <motion.div
                                key={card.title}
                                onMouseEnter={() => setHoveredCard(i)}
                                onMouseLeave={() => setHoveredCard(null)}
                                animate={{
                                    x: tx,
                                    y: isHov ? ty - 18 : ty,
                                    rotate: isHov ? 0 : rot,
                                    scale: isHov ? 1.06 : 1,
                                }}
                                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                                style={{
                                    flex: isCompact ? "0 0 176px" : "0 0 166px",
                                    marginLeft: !isCompact && i > 0 ? -24 : 0,
                                    padding: "13px 14px",
                                    backgroundColor: "#FFFFFF",
                                    color: "#292919",
                                    border: "1px solid #DCDCD0",
                                    boxShadow: isHov
                                        ? "0 26px 46px rgba(0,0,0,0.58)"
                                        : "0 16px 32px rgba(0,0,0,0.44)",
                                    zIndex: isHov ? 12 : 6 + (i === 2 ? 2 : i === 1 || i === 3 ? 1 : 0),
                                    cursor: "pointer",
                                }}
                            >
                                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                                    <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.06em", color: "#909083" }}>
                                        {card.tag}
                                    </span>
                                    <span style={{ width: 7, height: 7, borderRadius: "50%", backgroundColor: card.dot }} />
                                </div>
                                <div style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.15, marginBottom: 8 }}>
                                    {card.title}
                                </div>
                                <svg viewBox="0 0 64 24" style={{ width: "100%", height: 22, marginBottom: 6 }}>
                                    <path d={card.spark} fill="none" stroke={card.dot} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                <div style={{ fontSize: 11, fontWeight: 700, color: "#5C5C4E" }}>{card.metric}</div>
                            </motion.div>
                        )
                    })}
                </div>
            </div>

            {/* Bottom Torn-Paper Transition */}
            <svg
                viewBox="0 0 1440 48"
                preserveAspectRatio="none"
                data-fx-tag={effectTagTornPaper}
                style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    bottom: -1,
                    width: "100%",
                    height: 48,
                    zIndex: 8,
                    pointerEvents: "none",
                }}
            >
                <path
                    d="M0 32 L58 14 L125 28 L205 9 L290 26 L385 12 L480 30 L575 8 L675 24 L780 11 L880 28 L985 10 L1085 26 L1185 13 L1285 28 L1375 15 L1440 24 L1440 48 L0 48 Z"
                    fill="#F7F7EE"
                />
            </svg>
        </div>
    )
}

SidekickStage.defaultProps = {
    cosmosImage: "https://framerusercontent.com/images/vVPllQ75NNqKKCruzAGnqtpB98.jpg",
    scholarCutoutImage: "https://framerusercontent.com/images/bam8Tb46XcL9LrNmYTi5LpnYKSk.png",
    chapterTitle: "Sidekick",
    leadText:
        "See how AI quietly handles the complexity behind the scenes so you can focus on craft, storytelling, and bold creative decisions.",
    ctaLabel: "Play video",
    enableMotion: true,
    imageTagCosmos: "[IMG-SIDEKICK-COSMOS]",
    imageTagScholar: "[IMG-SIDEKICK-SCHOLAR]",
    effectTagOrbit: "[FX-COSMOS-ORBIT]",
    effectTagPulseFan: "[FX-PULSE-FAN]",
    effectTagTornPaper: "[FX-TORN-PAPER]",
}

addPropertyControls(SidekickStage, {
    cosmosImage: { type: ControlType.Image, title: "Cosmos 2D Art" },
    scholarCutoutImage: { type: ControlType.Image, title: "Scholar Cutout" },
    chapterTitle: { type: ControlType.String, title: "Title", defaultValue: "Sidekick" },
    leadText: {
        type: ControlType.String,
        title: "Lead Quote",
        displayTextArea: true,
        defaultValue:
            "See how AI quietly handles the complexity behind the scenes so you can focus on craft, storytelling, and bold creative decisions.",
    },
    ctaLabel: { type: ControlType.String, title: "Button Label", defaultValue: "Play video" },
    enableMotion: { type: ControlType.Boolean, title: "2.5D Motion", defaultValue: true },
    imageTagCosmos: { type: ControlType.String, title: "Tag: Cosmos IMG", defaultValue: "[IMG-SIDEKICK-COSMOS]" },
    imageTagScholar: { type: ControlType.String, title: "Tag: Scholar IMG", defaultValue: "[IMG-SIDEKICK-SCHOLAR]" },
    effectTagOrbit: { type: ControlType.String, title: "Tag: Orbit FX", defaultValue: "[FX-COSMOS-ORBIT]" },
    effectTagPulseFan: { type: ControlType.String, title: "Tag: Pulse FX", defaultValue: "[FX-PULSE-FAN]" },
    effectTagTornPaper: { type: ControlType.String, title: "Tag: Torn FX", defaultValue: "[FX-TORN-PAPER]" },
})
