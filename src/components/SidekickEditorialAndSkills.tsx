import * as React from "react"
import OrganicTornEdge from "./OrganicTornEdge.tsx"
import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { addPropertyControls, ControlType, RenderTarget } from "../lib/framer-shim"

const CAROUSEL_ITEMS = [
    {
        tag: "[IMG-CAROUSEL-1] · PROMPT",
        prompt: "Build a custom skate deck bundle builder with live truck & wheel pairing",
        accent: "#FF2A85",
        badge: "Custom App · 12s",
        previewTitle: "mvse Deck + Hardware Kit",
        previewMetric: "Auto-applies 15% bundle tier",
        bgPos: "12% 20%",
    },
    {
        tag: "[IMG-CAROUSEL-2] · PROMPT",
        prompt: "Create a VIP collector drop gate with instant Shop Pay verification",
        accent: "#6D28D9",
        badge: "Access Rule · 9s",
        previewTitle: "Renaissance Vault Access",
        previewMetric: "1,420 eligible collectors",
        bgPos: "52% 40%",
    },
    {
        tag: "[IMG-CAROUSEL-3] · PROMPT",
        prompt: "Generate a split-test banner for winter free shipping above $95",
        accent: "#D4AF37",
        badge: "Theme Block · 8s",
        previewTitle: "Dynamic Cart Progress Bar",
        previewMetric: "+19.4% AOV lift projected",
        bgPos: "82% 28%",
    },
    {
        tag: "[IMG-CAROUSEL-4] · PROMPT",
        prompt: "Summarize top 5 return reasons and draft updated fit notes automatically",
        accent: "#134E4A",
        badge: "Catalog Ops · 11s",
        previewTitle: "Size & Concave Fit Matrix",
        previewMetric: "42 SKUs enriched",
        bgPos: "34% 78%",
    },
    {
        tag: "[IMG-CAROUSEL-5] · PROMPT",
        prompt: "Translate product storytelling into French and Japanese preserving brand tone",
        accent: "#8B1E24",
        badge: "Localization · 7s",
        previewTitle: "Multi-Market Copy Sync",
        previewMetric: "12 locales published",
        bgPos: "74% 76%",
    },
]

const SKILLS_NODES = [
    { id: "pulse", label: "/pulse", x: 11, y: 16, size: 32, serif: true, desc: "Proactive daily store intelligence & anomaly alerts." },
    { id: "segment", label: "/segment", x: 33, y: 10, size: 20, serif: false, desc: "Instant RFM & VIP buyer audience builder." },
    { id: "catalog", label: "/catalog", x: 58, y: 15, size: 34, serif: true, desc: "Bulk enrich titles, metafields, and alt text." },
    { id: "bundle", label: "/bundle", x: 83, y: 12, size: 22, serif: false, desc: "Pair slow-moving SKUs with bestsellers." },
    { id: "copywrite", label: "/copywrite", x: 20, y: 40, size: 23, serif: false, desc: "Rewrite product drops in your brand voice." },
    { id: "translate", label: "/translate", x: 46, y: 36, size: 36, serif: true, desc: "Context-aware localization across 12 markets." },
    { id: "workflow", label: "/workflow", x: 72, y: 38, size: 28, serif: true, desc: "Turn plain English into Shopify Flow automations." },
    { id: "analytics", label: "/analytics", x: 90, y: 44, size: 19, serif: false, desc: "Ask natural questions, get SQL-backed charts." },
    { id: "theme", label: "/theme", x: 10, y: 68, size: 30, serif: true, desc: "Generate Liquid sections directly on canvas." },
    { id: "seo", label: "/seo", x: 34, y: 63, size: 19, serif: false, desc: "Audit metadata, schema, and Core Web Vitals." },
    { id: "discount", label: "/discount", x: 58, y: 65, size: 29, serif: true, desc: "Simulate margin impact before launching promos." },
    { id: "inventory", label: "/inventory", x: 81, y: 69, size: 21, serif: false, desc: "Forecast restock dates by regional warehouse." },
    { id: "rollout", label: "/rollout", x: 24, y: 88, size: 26, serif: true, desc: "Schedule staged storefront launches & A/B tests." },
    { id: "checkout", label: "/checkout", x: 51, y: 90, size: 20, serif: false, desc: "Optimize Shop Pay & address validation." },
    { id: "shipping", label: "/shipping", x: 76, y: 88, size: 30, serif: true, desc: "Compare carrier rates & package presets." },
]

const SKILL_EDGES: [string, string][] = [
    ["pulse", "segment"], ["pulse", "copywrite"], ["segment", "catalog"], ["catalog", "bundle"],
    ["catalog", "translate"], ["bundle", "workflow"], ["copywrite", "translate"], ["copywrite", "theme"],
    ["translate", "workflow"], ["translate", "seo"], ["workflow", "analytics"], ["workflow", "discount"],
    ["analytics", "inventory"], ["theme", "seo"], ["theme", "rollout"], ["seo", "discount"],
    ["discount", "inventory"], ["discount", "checkout"], ["rollout", "checkout"], ["checkout", "shipping"],
    ["inventory", "shipping"],
]

const DIRECTORY_ITEMS = [
    { title: "Sidekick mobile companion", desc: "Review Pulse alerts, approve drafts, and trigger rollouts straight from iOS and Android." },
    { title: "Custom app generation", desc: "Describe an internal merchant tool in plain language and ship a working embedded app in seconds." },
    { title: "Proactive margin guardrails", desc: "Automatic warnings before stacked discounts or shipping promos erode contribution margin." },
    { title: "Renaissance Slack emoji pack", desc: "233 hand-curated classical reaction emojis ready to drop into your team workspace." },
    { title: "Theme section co-editing", desc: "Refine typography, padding, and responsive rules directly inside the theme editor." },
    { title: "Multi-store knowledge memory", desc: "Sidekick remembers brand tone, packaging weights, and supplier lead times across shops." },
]

interface Props {
    oilSilkTexture?: string
    imageTagOilSilk?: string
    effectTagCarousel?: string
    effectTagSkills?: string
    effectTagDirectory?: string
    style?: React.CSSProperties
}

/**
 * Chapter I Continuation v2: Oil-Silk Framed Snap Carousel + Open Borderless Skills Constellation on #F7F7EE
 * Tags: [IMG-OIL-SILK], [FX-SNAP-CAROUSEL], [FX-SKILLS-CONSTELLATION], [FX-COMPACT-DIR]
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight fixed
 */
export default function SidekickEditorialAndSkills(props: Props) {
    const {
        oilSilkTexture,
        imageTagOilSilk = "[IMG-OIL-SILK]",
        effectTagCarousel = "[FX-SNAP-CAROUSEL]",
        effectTagSkills = "[FX-SKILLS-CONSTELLATION]",
        effectTagDirectory = "[FX-COMPACT-DIR]",
    } = props

    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const rootRef = useRef<HTMLDivElement>(null)
    const trackRef = useRef<HTMLDivElement>(null)
    const [isCompact, setIsCompact] = useState(false)
    const [activeSkillId, setActiveSkillId] = useState<string>("translate")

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

    const scrollCarousel = (dir: number) => {
        if (!trackRef.current) return
        trackRef.current.scrollBy({ left: dir * 320, behavior: "smooth" })
    }

    const activeSkill = SKILLS_NODES.find((n) => n.id === activeSkillId) || SKILLS_NODES[0]

    return (
        <div
            ref={rootRef}
            style={{
                position: "relative",
                width: "100%",
                height: "100%",
                backgroundColor: "#F7F7EE",
                color: "#292919",
                padding: isCompact ? "12px 20px 64px 20px" : "8px 48px 88px 268px",
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                display: "flex",
                flexDirection: "column",
                gap: isCompact ? 56 : 72,
                overflow: "visible",
                ...props.style,
            }}
        >
            {/* 1. OIL-SILK FRAMED HORIZONTAL SNAP CAROUSEL */}
            <section data-fx-tag={effectTagCarousel}>
                <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 16, marginBottom: 24 }}>
                    <div>
                        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", color: "#909083", marginBottom: 8 }}>
                            COMPLEXITY, DELEGATED
                        </div>
                        <h3 style={{ margin: 0, fontSize: isCompact ? 28 : 36, fontWeight: 700, lineHeight: 0.96, letterSpacing: "-0.03em" }}>
                            Custom apps from a single prompt
                        </h3>
                    </div>

                    {!isCompact && (
                        <div style={{ display: "flex", gap: 8 }}>
                            <button
                                type="button"
                                onClick={() => scrollCarousel(-1)}
                                aria-label="Previous prompt card"
                                style={{
                                    width: 34, height: 34, borderRadius: "50%",
                                    border: "1px solid #DCDCD0", backgroundColor: "#FFFFFF",
                                    color: "#292919", cursor: "pointer", fontWeight: 700,
                                }}
                            >
                                ←
                            </button>
                            <button
                                type="button"
                                onClick={() => scrollCarousel(1)}
                                aria-label="Next prompt card"
                                style={{
                                    width: 34, height: 34, borderRadius: "50%",
                                    border: "1px solid #DCDCD0", backgroundColor: "#FFFFFF",
                                    color: "#292919", cursor: "pointer", fontWeight: 700,
                                }}
                            >
                                →
                            </button>
                        </div>
                    )}
                </div>

                <div
                    ref={trackRef}
                    style={{
                        display: "flex",
                        gap: 18,
                        overflowX: "auto",
                        scrollSnapType: "x mandatory",
                        paddingBottom: 10,
                    }}
                >
                    {CAROUSEL_ITEMS.map((item) => (
                        <motion.article
                            key={item.tag}
                            data-img-tag={item.tag}
                            whileHover={isCanvas ? undefined : { y: -6 }}
                            transition={{ type: "spring", stiffness: 260, damping: 22 }}
                            style={{
                                position: "relative",
                                flex: isCompact ? "0 0 272px" : "0 0 304px",
                                scrollSnapAlign: "start",
                                padding: 14,
                                minHeight: 332,
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "space-between",
                                overflow: "hidden",
                                backgroundColor: "#1C1B15",
                                boxShadow: "0 14px 30px rgba(41,41,25,0.12)",
                            }}
                        >
                            {/* Painterly Oil-Silk Canvas Background inside card */}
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
                                    objectPosition: item.bgPos,
                                    filter: "brightness(0.76) contrast(1.06)",
                                }}
                            />

                            {/* Top Badge */}
                            <div style={{ position: "relative", zIndex: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <span
                                    style={{
                                        fontSize: 10,
                                        fontWeight: 700,
                                        padding: "4px 9px",
                                        borderRadius: 9999,
                                        backgroundColor: "rgba(18, 19, 13, 0.72)",
                                        backdropFilter: "blur(6px)",
                                        color: "#F7F7EE",
                                        border: "1px solid rgba(247,247,238,0.22)",
                                    }}
                                >
                                    {item.badge}
                                </span>
                                <span style={{ width: 9, height: 9, borderRadius: "50%", backgroundColor: item.accent, boxShadow: `0 0 10px ${item.accent}` }} />
                            </div>

                            {/* Crisp Floating White UI Card over Painterly Texture */}
                            <div
                                style={{
                                    position: "relative",
                                    zIndex: 2,
                                    backgroundColor: "#FFFFFF",
                                    padding: "16px 16px 14px",
                                    boxShadow: "0 18px 34px rgba(0,0,0,0.34)",
                                    border: "1px solid rgba(220,220,208,0.8)",
                                }}
                            >
                                <p
                                    style={{
                                        margin: 0,
                                        fontFamily: "'Instrument Serif', Georgia, serif",
                                        fontSize: 22,
                                        lineHeight: 1.04,
                                        letterSpacing: "-0.02em",
                                        color: "#292919",
                                        marginBottom: 14,
                                    }}
                                >
                                    “{item.prompt}”
                                </p>
                                <div
                                    style={{
                                        padding: "10px 12px",
                                        backgroundColor: "#F7F7EE",
                                        borderLeft: `3px solid ${item.accent}`,
                                    }}
                                >
                                    <div style={{ fontSize: 12, fontWeight: 700, color: "#292919", marginBottom: 2 }}>
                                        {item.previewTitle}
                                    </div>
                                    <div style={{ fontSize: 11, fontWeight: 600, color: "#909083" }}>
                                        {item.previewMetric}
                                    </div>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </section>

            {/* 2. BORDERLESS OPEN SKILLS CONSTELLATION DIRECTLY ON #F7F7EE PARCHMENT */}
            <section data-fx-tag={effectTagSkills}>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 16, marginBottom: 18 }}>
                    <div>
                        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", color: "#909083", marginBottom: 8 }}>
                            DESIGNS, REFINED · SKILLS CONSTELLATION
                        </div>
                        <h3 style={{ margin: 0, fontSize: isCompact ? 28 : 36, fontWeight: 700, lineHeight: 0.96, letterSpacing: "-0.03em" }}>
                            Command any workflow with slash skills
                        </h3>
                    </div>

                    <div
                        style={{
                            borderLeft: "2px solid #292919",
                            padding: "4px 0 4px 14px",
                            maxWidth: 360,
                        }}
                    >
                        <div style={{ fontSize: 13, fontWeight: 700, color: "#292919" }}>{activeSkill.label}</div>
                        <div style={{ fontSize: 12, color: "#5C5C4E", marginTop: 2 }}>{activeSkill.desc}</div>
                    </div>
                </div>

                {/* Open borderless canvas directly on #F7F7EE (no white box) */}
                <div
                    style={{
                        position: "relative",
                        width: "100%",
                        height: isCompact ? 340 : 400,
                        overflow: "visible",
                    }}
                >
                    <svg
                        viewBox="0 0 100 100"
                        preserveAspectRatio="none"
                        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
                    >
                        {SKILL_EDGES.map(([aId, bId]) => {
                            const a = SKILLS_NODES.find((n) => n.id === aId)
                            const b = SKILLS_NODES.find((n) => n.id === bId)
                            if (!a || !b) return null
                            const isLit = aId === activeSkillId || bId === activeSkillId
                            return (
                                <line
                                    key={`${aId}-${bId}`}
                                    x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                                    stroke={isLit ? "#292919" : "#D7D7CF"}
                                    strokeOpacity={isLit ? 0.92 : 0.78}
                                    strokeWidth={isLit ? 0.36 : 0.2}
                                    style={{ transition: "stroke 300ms ease-out, stroke-width 300ms ease-out" }}
                                />
                            )
                        })}
                    </svg>

                    {SKILLS_NODES.map((node) => {
                        const isActive = node.id === activeSkillId
                        const isNeighbor = SKILL_EDGES.some(
                            ([a, b]) => (a === activeSkillId && b === node.id) || (b === activeSkillId && a === node.id)
                        )
                        return (
                            <button
                                key={node.id}
                                type="button"
                                onMouseEnter={() => setActiveSkillId(node.id)}
                                onClick={() => setActiveSkillId(node.id)}
                                style={{
                                    position: "absolute",
                                    left: `${node.x}%`,
                                    top: `${node.y}%`,
                                    transform: `translate(-50%, -50%) scale(${isActive ? 1.15 : 1})`,
                                    background: isActive ? "#292919" : "#F7F7EE",
                                    color: isActive ? "#F7F7EE" : isNeighbor ? "#292919" : "#5C5C4E",
                                    border: isActive ? "1px solid #292919" : "1px solid transparent",
                                    borderRadius: 9999,
                                    padding: isCompact ? "4px 8px" : "4px 12px",
                                    fontFamily: node.serif
                                        ? "'Instrument Serif', Georgia, serif"
                                        : "'Plus Jakarta Sans', sans-serif",
                                    fontSize: isCompact ? Math.max(12, Math.round(node.size * 0.56)) : Math.round(node.size * 0.84),
                                    fontWeight: node.serif ? 400 : 700,
                                    letterSpacing: node.serif ? "-0.03em" : "-0.02em",
                                    lineHeight: 1,
                                    cursor: "pointer",
                                    transition: "all 260ms ease-out",
                                    zIndex: isActive ? 4 : 2,
                                }}
                            >
                                {node.label}
                            </button>
                        )
                    })}
                </div>
            </section>

            {/* 3. COMPACT 2-COLUMN DIRECTORY */}
            <section data-fx-tag={effectTagDirectory}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", color: "#909083", marginBottom: 18 }}>
                    MORE IN SIDEKICK · CHAPTER I
                </div>
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: isCompact ? "1fr" : "1fr 1fr",
                        gap: "20px 36px",
                        borderTop: "1px solid #DCDCD0",
                        paddingTop: 22,
                    }}
                >
                    {DIRECTORY_ITEMS.map((item) => (
                        <div key={item.title} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                            <div style={{ fontSize: 14, fontWeight: 700, color: "#292919" }}>
                                {item.title} <span style={{ color: "#909083" }}>↗</span>
                            </div>
                            <div style={{ fontSize: 14, lineHeight: 1.35, color: "#909083" }}>{item.desc}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Protruding Bottom Living Torn-Paper Edge — peels UP to reveal Chapter II (Agentic) underneath! */}
            <OrganicTornEdge
                solidSide="top"
                solidColor="#F7F7EE"
                height={114}
                seed={3.4}
                enableMotion={true}
                zIndex={18}
                fxTag="[FX-TORN-PAPER]"
                style={{ bottom: -112 }}
            />
        </div>
    )
}

SidekickEditorialAndSkills.defaultProps = {
    oilSilkTexture: "https://framerusercontent.com/images/CFvgVHEoCt7pzQdm0soRkMGYDw.jpg",
    imageTagOilSilk: "[IMG-OIL-SILK]",
    effectTagCarousel: "[FX-SNAP-CAROUSEL]",
    effectTagSkills: "[FX-SKILLS-CONSTELLATION]",
    effectTagDirectory: "[FX-COMPACT-DIR]",
}

addPropertyControls(SidekickEditorialAndSkills, {
    oilSilkTexture: { type: ControlType.Image, title: "Oil Silk BG" },
    imageTagOilSilk: { type: ControlType.String, title: "Tag: Oil Silk", defaultValue: "[IMG-OIL-SILK]" },
    effectTagCarousel: { type: ControlType.String, title: "Tag: Carousel", defaultValue: "[FX-SNAP-CAROUSEL]" },
    effectTagSkills: { type: ControlType.String, title: "Tag: Skills", defaultValue: "[FX-SKILLS-CONSTELLATION]" },
    effectTagDirectory: { type: ControlType.String, title: "Tag: Directory", defaultValue: "[FX-COMPACT-DIR]" },
})
