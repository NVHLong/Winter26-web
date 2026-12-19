import * as React from "react"
import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { addPropertyControls, ControlType, RenderTarget } from "../lib/framer-shim"
import { useInViewport } from "./useInViewport.tsx"

const SHOP_MINIS = [
    { label: "Virtual Try-On Mini", metric: "+29% add-to-cart", desc: "Embed interactive AR deck & apparel fit previews natively inside the Shop app feed." },
    { label: "Shop Cash Drops", metric: "3.4x repeat rate", desc: "Reward loyal buyers with exclusive Renaissance drop multipliers right at home screen." },
    { label: "Live Order Map", metric: "-42% WISMO tickets", desc: "Real-time parcel choreography with instant 1-tap reorders and matching accessories." },
]

const SHOP_CARDS = [
    { eyebrow: "MOBILE STOREFRONT", title: "Curated Shop Collections", desc: "Mirror your editorial lookbooks inside Shop with custom typography and full-bleed motion cards." },
    { eyebrow: "EXTENSIONS", title: "Shop Minis SDK", desc: "Build custom quizzes, bundle pickers, and VIP loyalty vaults running at native 60fps." },
    { eyebrow: "RETENTION", title: "Automated Shop Sign-In", desc: "Recognize 150M+ Shop buyers across your web storefront for seamless wishlists and cart sync." },
]

const SHOP_DIR = [
    { title: "Personalized home feed cards", desc: "Surface freshly restocked sizes to buyers who saved items previously." },
    { title: "In-app post-purchase reviews", desc: "Capture verified photo reviews automatically the day a parcel arrives." },
    { title: "Shop Promise delivery badges", desc: "Boost shopper confidence with AI-predicted 2-day arrival guarantees." },
    { title: "Instant brand follow milestones", desc: "Celebrate collector streaks with automatic secret-menu unlocks." },
]

interface Props {
    cosmosImage?: string
    oilSilkTexture?: string
    chapterTitle: string
    leadText: string
    effectTagMinis?: string
    enableMotion: boolean
    style?: React.CSSProperties
}

/**
 * Chapter VIII (#shop-app) — Nocturnal Cosmos + Shop Minis Switcher + 4+4+4 Grid
 * Tags: [IMG-COSMOS-OPS-BG], [FX-SHOP-MINIS], [FX-TORN-PAPER]
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight fixed
 */
export default function ShopAppStage(props: Props) {
    const { cosmosImage, oilSilkTexture, chapterTitle, leadText, effectTagMinis = "[FX-SHOP-MINIS]", enableMotion } = props
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const rootRef = useRef<HTMLDivElement>(null)
    const openerRef = useRef<HTMLDivElement>(null)
    const pinRef = useRef<HTMLDivElement>(null)
    const [miniIdx, setMiniIdx] = useState(0)
    const [isCompact, setIsCompact] = useState(false)
    const bgRef = useRef<HTMLDivElement>(null)
    const charRef = useRef<HTMLDivElement>(null)
    const inView = useInViewport(rootRef, "260px")
    const animateOn = enableMotion && !isCanvas && inView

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

    const firstChar = leadText ? leadText.charAt(0) : "M"
    const restText = leadText ? leadText.slice(1) : ""
    const curMini = SHOP_MINIS[miniIdx] || SHOP_MINIS[0]

    return (
        <div
            ref={rootRef}
            id="shop-app"
            data-chapter-id="shop-app"
            style={{
                position: "relative",
                width: "100%",
                height: "100%",
                backgroundColor: "#06070F",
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
                    if (charRef.current) charRef.current.style.transform = "translate3d(" + (mx * 16).toFixed(1) + "px," + (my * 7).toFixed(1) + "px,0)"
                }}
                style={{ position: "relative", zIndex: 1, overflow: "visible" }}
            >
                <div
                    ref={pinRef}
                    style={{
                        position: isCanvas ? "relative" : "sticky", top: 0,
                        padding: isCompact ? "96px 20px 124px 20px" : "116px 48px 144px 268px",
                        minHeight: isCompact ? 620 : 700,
                        color: "#F7F7EE",
                        overflow: "hidden",
                    }}
                >
                    <div ref={bgRef} style={{ position: "absolute", inset: "-3%", transition: "transform 220ms ease-out" }}>
                        <img
                            src={cosmosImage}
                            alt=""
                            data-img-tag="[IMG-SHOP-APP-BG]"
                            loading="lazy"
                            decoding="async"
                            style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                                objectPosition: "74% 38%",
                                display: "block",
                            }}
                        />
                    </div>
                    {/* Layer 2 (BEHIND SUBJECT): Sunlit Tuscan golden pollen motes drifting behind youth & horse */}
                    <div style={{ position: "absolute", inset: 0, zIndex: 2, pointerEvents: "none", overflow: "hidden" }}>
                        {[
                            { x: "56%", y: "24%", s: 2.8, d: 6.2, del: 0 },
                            { x: "68%", y: "18%", s: 2.2, d: 7.4, del: 0.8 },
                            { x: "79%", y: "34%", s: 3.0, d: 6.8, del: 1.5 },
                            { x: "62%", y: "58%", s: 2.4, d: 7.1, del: 0.4 },
                            { x: "86%", y: "48%", s: 2.6, d: 6.5, del: 1.9 },
                            { x: "74%", y: "66%", s: 2.0, d: 5.9, del: 1.1 },
                        ].map((m, idx) => (
                            <motion.span
                                key={"sm" + idx}
                                animate={animateOn ? { x: [0, 18, -6, 0], y: [0, -22, -34, 0], opacity: [0.12, 0.85, 0.12] } : { opacity: 0.2 }}
                                transition={{ duration: m.d, delay: m.del, repeat: Infinity, ease: "easeInOut" }}
                                style={{
                                    position: "absolute",
                                    left: m.x,
                                    top: m.y,
                                    width: m.s,
                                    height: m.s,
                                    borderRadius: "50%",
                                    backgroundColor: "#FFF3D1",
                                    boxShadow: "0 0 8px rgba(255, 226, 152, 0.8)",
                                }}
                            />
                        ))}
                    </div>

                    {/* Layer 3 (SUBJECT): Separated 2.5D Botticelli Youth in Purple Cap & White Horse [IMG-SHOP-CHAR][FX-SHOP-CHAR-MOTION] */}
                    <div
                        ref={charRef}
                        data-img-tag="[IMG-SHOP-CHAR]"
                        data-fx-tag="[FX-SHOP-CHAR-MOTION]"
                        style={{
                            position: "absolute",
                            right: isCompact ? "-12%" : "1.5%",
                            bottom: "-1%",
                            height: isCompact ? "66%" : "88%",
                            zIndex: 3,
                            pointerEvents: "none",
                            transition: "transform 220ms ease-out",
                            display: "flex",
                            alignItems: "flex-end",
                            justifyContent: "flex-end",
                        }}
                    >
                        <motion.img
                            src="./shop-char-fg.webp"
                            alt="Isolated Botticelli youth in purple cap holding Shop phone beside white horse"
                            decoding="async"
                            animate={animateOn ? { scaleY: [1, 1.016, 1], y: [0, -3, 0], rotate: [-0.35, 0.45, -0.35] } : { scaleY: 1, y: 0, rotate: 0 }}
                            transition={{ duration: 6.0, repeat: Infinity, ease: "easeInOut" }}
                            style={{
                                height: "100%",
                                width: "auto",
                                display: "block",
                                transformOrigin: "50% 95%",
                                filter: "drop-shadow(-10px 16px 26px rgba(14,10,28,0.48))",
                            }}
                        />
                    </div>

                    {/* Layer 4 (IN FRONT OF SUBJECT): Pulsing violet Shop phone-screen glow & pulse rings [FX-SHOP-PHONE-GLOW] */}
                    <div
                        data-fx-tag="[FX-SHOP-PHONE-GLOW]"
                        style={{
                            position: "absolute",
                            inset: 0,
                            zIndex: 3,
                            pointerEvents: "none",
                            overflow: "hidden",
                        }}
                    >
                        <motion.div
                            animate={animateOn ? { opacity: [0.2, 0.48, 0.2], scale: [0.96, 1.08, 0.96] } : { opacity: 0.22 }}
                            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
                            style={{
                                position: "absolute",
                                left: isCompact ? "34%" : "43%",
                                top: isCompact ? "20%" : "21%",
                                width: 300,
                                height: 300,
                                borderRadius: "50%",
                                background: "radial-gradient(circle, rgba(168,118,255,0.48) 0%, rgba(124,77,255,0.16) 48%, rgba(124,77,255,0) 74%)",
                                mixBlendMode: "screen",
                            }}
                        />
                        {[0, 1.6].map((del, i) => (
                            <motion.span
                                key={i}
                                animate={animateOn ? { scale: [0.4, 1.65], opacity: [0.55, 0] } : { opacity: 0 }}
                                transition={{ duration: 3.2, delay: del, repeat: Infinity, ease: "easeOut" }}
                                style={{
                                    position: "absolute",
                                    left: isCompact ? "44%" : "49%",
                                    top: isCompact ? "28%" : "30%",
                                    width: 110,
                                    height: 110,
                                    borderRadius: "50%",
                                    border: "1.2px solid rgba(196, 152, 255, 0.72)",
                                }}
                            />
                        ))}
                    </div>
                    <div
                        style={{
                            position: "absolute",
                            inset: 0,
                            background: "linear-gradient(90deg, rgba(14,13,12,0.88) 0%, rgba(14,13,12,0.46) 46%, rgba(14,13,12,0.06) 100%)",
                        }}
                    />

                    <div style={{ position: "relative", zIndex: 4, maxWidth: 860 }}>
                        <h2 style={{ margin: 0, fontSize: isCompact ? 60 : "clamp(72px, 9.2vw, 148px)", fontWeight: 700, lineHeight: 0.9, letterSpacing: "-0.03em", color: "#F7F7EE" }}>
                            {chapterTitle}
                        </h2>
                        <p
                            style={{
                                marginTop: isCompact ? 20 : 30,
                                marginBottom: 32,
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
                            data-fx-tag={effectTagMinis}
                            style={{
                                maxWidth: 540,
                                backgroundColor: "rgba(18, 14, 34, 0.92)",
                                border: "1px solid rgba(167, 139, 250, 0.36)",
                                padding: 18,
                            }}
                        >
                            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
                                {SHOP_MINIS.map((m, idx) => (
                                    <button
                                        key={m.label}
                                        type="button"
                                        onClick={() => setMiniIdx(idx)}
                                        style={{
                                            border: idx === miniIdx ? "1px solid #C4B5FD" : "1px solid rgba(247,247,238,0.22)",
                                            backgroundColor: idx === miniIdx ? "#6D28D9" : "transparent",
                                            color: "#F7F7EE",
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
                            <div style={{ fontSize: 20, fontWeight: 700, color: "#E9D5FF", marginBottom: 4 }}>{curMini.metric}</div>
                            <div style={{ fontSize: 13, lineHeight: 1.4, color: "rgba(247,247,238,0.82)" }}>{curMini.desc}</div>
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

                <div style={{ display: "grid", gridTemplateColumns: isCompact ? "1fr" : "1fr 1fr 1fr", gap: 14 }}>
                    {SHOP_CARDS.map((card, i) => (
                        <div
                            key={card.title}
                            style={{
                                padding: 12,
                                backgroundImage: oilSilkTexture ? `url(${oilSilkTexture})` : undefined,
                                backgroundSize: "cover",
                                backgroundPosition: i === 0 ? "25% 20%" : i === 1 ? "65% 40%" : "40% 80%",
                                backgroundColor: "#292919",
                            }}
                        >
                            <div style={{ backgroundColor: "#FFFFFF", padding: 18, minHeight: 148 }}>
                                <div style={{ fontSize: 10, fontWeight: 700, color: "#6D28D9", letterSpacing: "0.06em", marginBottom: 8 }}>{card.eyebrow}</div>
                                <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}>{card.title}</div>
                                <p style={{ margin: 0, fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 19, lineHeight: 1.08, color: "#5C5C4E" }}>{card.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div>
                    <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", color: "#909083", marginBottom: 16 }}>
                        MORE IN SHOP APP · CHAPTER VIII
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: isCompact ? "1fr" : "1fr 1fr", gap: "16px 34px", borderTop: "1px solid #DCDCD0", paddingTop: 20 }}>
                        {SHOP_DIR.map((item) => (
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

ShopAppStage.defaultProps = {
    cosmosImage: "./shop-sky-clean-bg.webp",
    oilSilkTexture: "https://framerusercontent.com/images/CFvgVHEoCt7pzQdm0soRkMGYDw.jpg",
    chapterTitle: "Shop app",
    leadText: "Meet hundreds of millions of loyal mobile shoppers in an editorial app built for instant discovery.",
    effectTagMinis: "[FX-SHOP-MINIS]",
    enableMotion: true,
}

addPropertyControls(ShopAppStage, {
    cosmosImage: { type: ControlType.Image, title: "Cosmos 2D Art" },
    oilSilkTexture: { type: ControlType.Image, title: "Oil Silk BG" },
    chapterTitle: { type: ControlType.String, title: "Title", defaultValue: "Shop app" },
    leadText: { type: ControlType.String, title: "Lead Quote", displayTextArea: true, defaultValue: "Meet hundreds of millions of loyal mobile shoppers in an editorial app built for instant discovery." },
    effectTagMinis: { type: ControlType.String, title: "Tag: Minis FX", defaultValue: "[FX-SHOP-MINIS]" },
    enableMotion: { type: ControlType.Boolean, title: "2.5D Motion", defaultValue: true },
})
