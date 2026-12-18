import * as React from "react"
import OrganicTornEdge from "./OrganicTornEdge.tsx"
import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { addPropertyControls, ControlType, RenderTarget } from "../lib/framer-shim"

const ROLLOUT_STAGES = [
    { id: "draft", label: "Draft", pct: 0, traffic: "0% live", conv: "Baseline 3.1%", note: "Previewing Winter ’26 theme branch privately." },
    { id: "canary", label: "Canary 15%", pct: 15, traffic: "15% US Mobile", conv: "3.4% (+9.6%)", note: "Sidekick monitors checkout latency & CLS automatically." },
    { id: "split", label: "Split 50/50", pct: 50, traffic: "50% Split Test", conv: "3.7% (+19.3%)", note: "Variant B leading in Cart-to-Checkout conversion." },
    { id: "full", label: "Full 100%", pct: 100, traffic: "100% Global", conv: "3.8% Winner", note: "Promoted automatically after statistical confidence." },
]

const ONLINE_DIR = [
    { title: "Edge-cached product routes", desc: "Sub-50ms storefront page transitions globally across 300+ edge PoPs." },
    { title: "Shopify SimGym app", desc: "Simulate 10,000 AI shopper journeys before pushing theme edits live." },
    { title: "Theme block presets", desc: "Save, share, and lock editorial grid ratios across every landing page." },
    { title: "Predictive search tuning", desc: "Boost seasonal collections and typo tolerance with zero manual synonyms." },
    { title: "Zero-CLS media frames", desc: "Automatic aspect-ratio locking for 2D paintings and high-res product shots." },
    { title: "Storefront A/B analytics", desc: "Real-time revenue-per-session attribution built directly into Rollouts." },
]

interface Props {
    oilSilkTexture?: string
    imageTagOilSilk?: string
    effectTagRollouts?: string
    effectTagBento?: string
    effectTagTinker?: string
    style?: React.CSSProperties
}

/**
 * Chapter III (#online) v2 — Oil-Silk Framed Interactive Rollouts + Painterly Bento + Tinker Spotlight
 * Tags: [IMG-OIL-SILK], [FX-ROLLOUTS-TIMELINE], [FX-BENTO-6-3-3], [FX-TINKER-SPOTLIGHT]
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight fixed
 */
export default function OnlineInteractiveAndTinker(props: Props) {
    const {
        oilSilkTexture,
        imageTagOilSilk = "[IMG-OIL-SILK]",
        effectTagRollouts = "[FX-ROLLOUTS-TIMELINE]",
        effectTagBento = "[FX-BENTO-6-3-3]",
        effectTagTinker = "[FX-TINKER-SPOTLIGHT]",
    } = props

    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const rootRef = useRef<HTMLDivElement>(null)
    const [isCompact, setIsCompact] = useState(false)
    const [stageIdx, setStageIdx] = useState(2)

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

    const stage = ROLLOUT_STAGES[stageIdx] || ROLLOUT_STAGES[0]

    return (
        <div
            ref={rootRef}
            style={{
                position: "relative",
                width: "100%",
                height: "100%",
                backgroundColor: "#141510",
                color: "#292919",
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                overflow: "visible",
                ...props.style,
            }}
        >
            {/* Protruding Top Living Torn-Paper Edge — physically wipes UP OVER sticky Chapter III Online Opener! */}
            <OrganicTornEdge
                solidSide="bottom"
                solidColor="#F7F7EE"
                height={114}
                seed={5.2}
                enableMotion={true}
                zIndex={18}
                fxTag="[FX-TORN-PAPER]"
                style={{ top: -112 }}
            />

            <div
                data-chapter-id="online"
                data-nav-theme="light"
                style={{
                    position: "relative",
                    zIndex: 4,
                    backgroundColor: "#F7F7EE",
                    overflow: "visible",
                    padding: isCompact ? "44px 20px 48px 20px" : "56px 48px 56px 268px",
                    display: "flex",
                    flexDirection: "column",
                    gap: isCompact ? 34 : 44,
                }}
            >
                {/* 1. OIL-SILK FRAMED ROLLOUTS STAGE */}
                <section data-fx-tag={effectTagRollouts}>
                    <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", color: "#909083", marginBottom: 8 }}>
                        ROLLOUTS · LIVE STOREFRONT TIMELINE
                    </div>
                    <h3 style={{ margin: 0, fontSize: isCompact ? 28 : 38, fontWeight: 700, lineHeight: 0.96, letterSpacing: "-0.03em", marginBottom: 20 }}>
                        Test and time your launches with Rollouts
                    </h3>

                    {/* Painterly Oil-Silk Canvas Staging Frame behind crisp white UI */}
                    <div
                        style={{
                            position: "relative",
                            padding: isCompact ? 14 : 26,
                            overflow: "hidden",
                            backgroundColor: "#1A1B16",
                        }}
                    >
                        <img
                            src={oilSilkTexture}
                            alt=""
                            data-img-tag={imageTagOilSilk}
                            style={{
                                position: "absolute",
                                inset: 0,
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                                objectPosition: "45% 50%",
                                filter: "brightness(0.82) contrast(1.06)",
                            }}
                        />

                        <div
                            style={{
                                position: "relative",
                                zIndex: 2,
                                backgroundColor: "#FFFFFF",
                                border: "1px solid rgba(220,220,208,0.85)",
                                padding: isCompact ? 16 : 24,
                                boxShadow: "0 24px 48px rgba(0,0,0,0.42)",
                            }}
                        >
                            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
                                {ROLLOUT_STAGES.map((st, idx) => {
                                    const active = idx === stageIdx
                                    return (
                                        <button
                                            key={st.id}
                                            type="button"
                                            onClick={() => setStageIdx(idx)}
                                            style={{
                                                padding: "7px 14px",
                                                borderRadius: 9999,
                                                border: `1px solid ${active ? "#292919" : "#DCDCD0"}`,
                                                backgroundColor: active ? "#292919" : "#F7F7EE",
                                                color: active ? "#F7F7EE" : "#5C5C4E",
                                                fontSize: 12,
                                                fontWeight: 700,
                                                cursor: "pointer",
                                                transition: "all 200ms ease",
                                            }}
                                        >
                                            {st.label}
                                        </button>
                                    )
                                })}
                            </div>

                            <div style={{ display: "grid", gridTemplateColumns: isCompact ? "1fr" : "1.2fr 0.8fr", gap: 18, alignItems: "center" }}>
                                <div>
                                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 700, marginBottom: 8 }}>
                                        <span>Winter ’26 Variant Traffic</span>
                                        <span style={{ color: "#FF2A85" }}>{stage.traffic}</span>
                                    </div>
                                    <div style={{ height: 14, backgroundColor: "#F7F7EE", border: "1px solid #DCDCD0", overflow: "hidden", marginBottom: 14 }}>
                                        <motion.div
                                            initial={false}
                                            animate={{ width: `${Math.max(4, stage.pct)}%` }}
                                            transition={isCanvas ? { duration: 0 } : { type: "spring", stiffness: 180, damping: 22 }}
                                            style={{ height: "100%", background: "linear-gradient(90deg, #292919 0%, #FF2A85 100%)" }}
                                        />
                                    </div>
                                    <p style={{ margin: 0, fontSize: 13, lineHeight: 1.4, color: "#5C5C4E" }}>{stage.note}</p>
                                </div>

                                <div style={{ backgroundColor: "#F7F7EE", border: "1px solid #DCDCD0", padding: "14px 16px" }}>
                                    <div style={{ fontSize: 10, fontWeight: 700, color: "#909083", letterSpacing: "0.06em" }}>PROJECTED CONVERSION</div>
                                    <div style={{ fontSize: 24, fontWeight: 700, color: "#292919", marginTop: 4 }}>{stage.conv}</div>
                                    <div style={{ fontSize: 11, color: "#5C5C4E", marginTop: 2 }}>Zero theme redeploys required</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 2. ASYMMETRIC BENTO GRID (6 + 3 + 3) WITH PAINTERLY HEADER STRIP */}
                <section data-fx-tag={effectTagBento}>
                    <div style={{ display: "grid", gridTemplateColumns: isCompact ? "1fr" : "2fr 1fr 1fr", gap: 14 }}>
                        <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #DCDCD0", padding: 20 }}>
                            <div style={{ fontSize: 10, fontWeight: 700, color: "#FF2A85", letterSpacing: "0.06em", marginBottom: 8 }}>SIMULATE BEFORE LAUNCH</div>
                            <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Shopify SimGym app</div>
                            <p style={{ margin: "0 0 14px 0", fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 21, lineHeight: 1.08, color: "#5C5C4E" }}>
                                Run synthetic shopper cohorts across your storefront to uncover friction before real buyers arrive.
                            </p>
                            {/* [FX-SIMGYM-BOTS] Floating Renaissance AI Shopper personas */}
                            <div data-fx-tag="[FX-SIMGYM-BOTS]" style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                                {[
                                    { name: "Niccolò", role: "Impulse Buyer", badge: "#FF2A85" },
                                    { name: "Lucrezia 🎧", role: "VIP Collector", badge: "#6D28D9" },
                                    { name: "Ginevra", role: "Mobile Bouncer", badge: "#D4AF37" },
                                    { name: "Federico", role: "Bundle Seeker", badge: "#134E4A" },
                                ].map((bot, idx) => (
                                    <motion.span
                                        key={bot.name}
                                        animate={{ y: [0, idx % 2 === 0 ? -3 : 3, 0] }}
                                        transition={{ duration: 3.2 + idx * 0.4, repeat: Infinity, ease: "easeInOut" }}
                                        style={{
                                            display: "inline-flex",
                                            alignItems: "center",
                                            gap: 6,
                                            padding: "4px 9px",
                                            borderRadius: 9999,
                                            backgroundColor: "#F7F7EE",
                                            border: "1px solid #DCDCD0",
                                            fontSize: 10,
                                            fontWeight: 700,
                                            color: "#292919",
                                        }}
                                    >
                                        <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: bot.badge }} />
                                        {bot.name} <span style={{ color: "#909083", fontWeight: 500 }}>· {bot.role}</span>
                                    </motion.span>
                                ))}
                            </div>
                        </div>

                        <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #DCDCD0", padding: 20 }}>
                            <div style={{ fontSize: 10, fontWeight: 700, color: "#909083", marginBottom: 8 }}>DESIGN</div>
                            <div style={{ fontSize: 17, fontWeight: 700, marginBottom: 6 }}>Theme blocks</div>
                            <p style={{ margin: 0, fontSize: 13, lineHeight: 1.35, color: "#5C5C4E" }}>Nestable layout primitives with responsive overrides.</p>
                        </div>

                        <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #DCDCD0", padding: 20 }}>
                            <div style={{ fontSize: 10, fontWeight: 700, color: "#909083", marginBottom: 8 }}>SPEED</div>
                            <div style={{ fontSize: 17, fontWeight: 700, marginBottom: 6 }}>Instant media</div>
                            <p style={{ margin: 0, fontSize: 13, lineHeight: 1.35, color: "#5C5C4E" }}>AVIF &amp; WebP edge decoding for crisp oil textures.</p>
                        </div>
                    </div>
                </section>

                {/* 3. COMPACT DIRECTORY */}
                <section>
                    <div style={{ display: "grid", gridTemplateColumns: isCompact ? "1fr" : "1fr 1fr", gap: "18px 36px", borderTop: "1px solid #DCDCD0", paddingTop: 20 }}>
                        {ONLINE_DIR.map((item) => (
                            <div key={item.title}>
                                <div style={{ fontSize: 14, fontWeight: 700, color: "#292919" }}>
                                    {item.title} <span style={{ color: "#909083" }}>↗</span>
                                </div>
                                <div style={{ fontSize: 13, lineHeight: 1.35, color: "#909083", marginTop: 2 }}>{item.desc}</div>
                            </div>
                        ))}
                    </div>
                </section>

            </div>

            {/* 4. FULL-WIDTH DARK INTRODUCING TINKER BLOCK */}
            <section
                data-fx-tag={effectTagTinker}
                style={{
                    position: "relative",
                    zIndex: 4,
                    backgroundColor: "#141510",
                    color: "#F7F7EE",
                    padding: isCompact ? "44px 20px" : "54px 48px 54px 268px",
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 20,
                    borderTop: "1px solid #292919",
                }}
            >
                <div style={{ maxWidth: 560 }}>
                    <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", color: "#D4AF37", marginBottom: 8 }}>
                        INTRODUCING TINKER · AI THEME STUDIO
                    </div>
                    <h4 style={{ margin: 0, fontSize: isCompact ? 28 : 36, fontWeight: 700, lineHeight: 0.98, letterSpacing: "-0.03em" }}>
                        Sculpt custom storefronts visually from prompt to Liquid
                    </h4>
                </div>
                <a
                    href="#retail"
                    style={{
                        display: "inline-flex", alignItems: "center", gap: 8, height: 36, padding: "0 18px",
                        borderRadius: 9999, backgroundColor: "#F7F7EE", color: "#292919",
                        fontSize: 13, fontWeight: 700, textDecoration: "none",
                    }}
                >
                    <span>▶</span>
                    <span>Watch Tinker preview</span>
                </a>
            </section>
        </div>
    )
}

OnlineInteractiveAndTinker.defaultProps = {
    oilSilkTexture: "https://framerusercontent.com/images/CFvgVHEoCt7pzQdm0soRkMGYDw.jpg",
    imageTagOilSilk: "[IMG-OIL-SILK]",
    effectTagRollouts: "[FX-ROLLOUTS-TIMELINE]",
    effectTagBento: "[FX-BENTO-6-3-3]",
    effectTagTinker: "[FX-TINKER-SPOTLIGHT]",
}

addPropertyControls(OnlineInteractiveAndTinker, {
    oilSilkTexture: { type: ControlType.Image, title: "Oil Silk BG" },
    imageTagOilSilk: { type: ControlType.String, title: "Tag: Oil Silk", defaultValue: "[IMG-OIL-SILK]" },
    effectTagRollouts: { type: ControlType.String, title: "Tag: Rollouts", defaultValue: "[FX-ROLLOUTS-TIMELINE]" },
    effectTagBento: { type: ControlType.String, title: "Tag: Bento", defaultValue: "[FX-BENTO-6-3-3]" },
    effectTagTinker: { type: ControlType.String, title: "Tag: Tinker", defaultValue: "[FX-TINKER-SPOTLIGHT]" },
})
