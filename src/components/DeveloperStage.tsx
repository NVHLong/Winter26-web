import * as React from "react"
import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { addPropertyControls, ControlType, RenderTarget } from "../lib/framer-shim"
import { useInViewport } from "./useInViewport.tsx"

const MCP_TOOLS = [
    {
        name: "search_shop_catalog",
        badge: "Storefront MCP",
        payload: '{ "query": "maple concave deck", "inStock": true, "currency": "USD" }',
        result: "3 verified SKUs returned in 28ms · schema-validated",
    },
    {
        name: "create_agentic_cart",
        badge: "Checkout MCP",
        payload: '{ "lines": [{ "merchandiseId": "gid://shopify/Variant/4091", "qty": 1 }] }',
        result: "Checkout permalink signed · Shop Pay passkey ready",
    },
    {
        name: "introspect_admin_graphql",
        badge: "Dev Docs MCP",
        payload: '{ "apiVersion": "2026-01", "topic": "productVariantsBulkUpdate" }',
        result: "Exact typed mutation + WebAssembly Function template",
    },
]

const AGENTIC_DEV_CARDS = [
    { tag: "AGENTIC COMMERCE", title: "Storefront MCP endpoints", desc: "Every Shopify store automatically exposes a standards-compliant Model Context Protocol server for AI agents." },
    { tag: "AI AGENTS", title: "Universal Cart & Checkout Kit", desc: "Drop signed Shop Pay checkout flows directly into conversational UIs, native apps, and agent runtimes." },
    { tag: "SANDBOX", title: "Instant dev store snapshots", desc: "Clone production themes, metafields, and synthetic catalog data into isolated branch stores in seconds." },
    { tag: "OBSERVABILITY", title: "Next-gen Dev Dashboard", desc: "Inspect GraphQL rate limits, function execution traces, and webhook logs from a single unified console." },
]

const PLATFORM_CARDS = [
    { tag: "WEBASSEMBLY", title: "Shopify Functions in Rust & JS", desc: "Extend discounts, delivery sorting, and cart validation at sub-5ms edge latency." },
    { tag: "HEADLESS", title: "Hydrogen & Oxygen 2026", desc: "React Router v7 streaming SSR deployed globally across 300+ edge PoPs." },
    { tag: "UI EXTENSIONS", title: "Polaris Web Components", desc: "One lightweight web-component UI library shared across Admin, Checkout, POS, and Customer Accounts." },
    { tag: "GRAPHQL", title: "Unified 2026-01 Admin API", desc: "High-throughput bulk mutations with 2,000-variant product support natively." },
]

const DEV_DIR = [
    { title: "Shopify CLI 4.0 hot reload", desc: "Sub-second local tunneling for themes, functions, and checkout extensions." },
    { title: "2,048 variants per product API", desc: "Model complex color, size, concave, and grip matrices without workaround splits." },
    { title: "Declarative app config (TOML)", desc: "Version-control webhooks, scopes, and extension targets cleanly in Git." },
    { title: "Metaobjects GraphQL filtering", desc: "Query structured editorial lookbooks and custom data models directly at the edge." },
    { title: "Liquid theme block nesting", desc: "Author composable multi-level theme blocks with typed presets and live inspector previews." },
    { title: "Customer Account UI extensions", desc: "Build custom returns, warranty claims, and collector vaults inside native accounts." },
    { title: "POS UI extension parity", desc: "Deploy identical React & Polaris extensions across iOS and Android retail registers." },
    { title: "Webhook Pub/Sub & EventBridge", desc: "Stream order and inventory events directly to GCP Pub/Sub and AWS EventBridge." },
    { title: "Checkout pixel sandbox v2", desc: "Strict zero-blocking worker isolation for analytics and conversion tags." },
    { title: "GraphiQL local Explorer", desc: "Interactive schema autocomplete with real-time query cost telemetry." },
    { title: "Function input query compression", desc: "Expanded 128KB payload budgets for complex B2B and tiered discount logic." },
    { title: "Hydrogen visual editor bridge", desc: "Pair headless React components with live merchant drag-and-drop editing." },
    { title: "Flow custom triggers & actions", desc: "Expose your embedded app's capabilities as native Shopify Flow building blocks." },
    { title: "App Bridge 4.0 modal & toast APIs", desc: "Zero-iframe-flicker navigation and native Admin chrome integration." },
    { title: "Discount combinability engine", desc: "Predictable deterministic stacking across product, order, and shipping functions." },
    { title: "Theme Check static analyzer", desc: "Catch Liquid performance bottlenecks and accessibility issues automatically in CI." },
    { title: "Storefront API cart buyer identity", desc: "Bind B2B company locations, market pricing, and Shop Pay tokens in one mutation." },
    { title: "Automated app review pre-flight", desc: "Run instant security, billing, and Web Vitals checks before submitting to App Store." },
    { title: "Direct API access for POS", desc: "Query Storefront & Admin GraphQL straight from POS UI extensions with zero backend." },
    { title: "MCP server SDK for partner apps", desc: "Let Sidekick and external AI agents invoke your app's tools safely with OAuth scopes." },
]

interface Props {
    sketchImage?: string
    chapterTitle: string
    leadText: string
    imageTagSketch?: string
    effectTagSketch?: string
    effectTagMCP?: string
    style?: React.CSSProperties
}

/**
 * Chapter XII (#developer) — Full-Light Sepia Da Vinci Sketchbook + Full-Bleed MCP Spotlight + 20-Item Technical Directory
 * Tags: [IMG-DEV-SKETCH], [FX-DEV-SKETCHBOOK], [FX-DEV-MCP-SPOTLIGHT]
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight fixed
 */
export default function DeveloperStage(props: Props) {
    const {
        sketchImage,
        chapterTitle,
        leadText,
        imageTagSketch = "[IMG-DEV-SKETCH]",
        effectTagSketch = "[FX-DEV-SKETCHBOOK]",
        effectTagMCP = "[FX-DEV-MCP-SPOTLIGHT]",
    } = props

    const rootRef = useRef<HTMLDivElement>(null)
    const [mcpIdx, setMcpIdx] = useState(0)
    const [isCompact, setIsCompact] = useState(false)
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const bgRef = useRef<HTMLDivElement>(null)
    const youthRef = useRef<HTMLDivElement>(null)
    const inView = useInViewport(rootRef, "260px")
    const animateOn = !isCanvas && inView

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

    const firstChar = leadText ? leadText.charAt(0) : "B"
    const restText = leadText ? leadText.slice(1) : ""
    const curMcp = MCP_TOOLS[mcpIdx] || MCP_TOOLS[0]

    return (
        <div
            ref={rootRef}
            id="developer"
            data-chapter-id="developer"
            data-nav-theme="light"
            style={{
                position: "relative",
                width: "100%",
                height: "100%",
                backgroundColor: "#F7F7EE",
                color: "#292919",
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                overflow: "hidden",
                borderTop: "1px solid #DCDCD0",
                ...props.style,
            }}
        >
            {/* 1. DA VINCI SKETCHBOOK FULL-LIGHT OPENER */}
            <div
                data-fx-tag={effectTagSketch}
                onMouseMove={(e) => {
                    if (!animateOn) return
                    const r = e.currentTarget.getBoundingClientRect()
                    const mx = (e.clientX - r.left) / r.width - 0.5
                    const my = (e.clientY - r.top) / r.height - 0.5
                    if (bgRef.current) bgRef.current.style.transform = "translate3d(" + (-mx * 10).toFixed(1) + "px," + (-my * 6).toFixed(1) + "px,0)"
                    if (youthRef.current) youthRef.current.style.transform = "translate3d(" + (mx * 16).toFixed(1) + "px," + (my * 8).toFixed(1) + "px,0)"
                }}
                style={{
                    position: "relative",
                    padding: isCompact ? "64px 20px 56px 20px" : "92px 48px 72px 268px",
                    overflow: "hidden",
                }}
            >
                <div ref={bgRef} style={{ position: "absolute", inset: "-2%", transition: "transform 220ms ease-out", willChange: "transform", pointerEvents: "none" }}>
                    <img
                        src={sketchImage}
                        alt="Da Vinci sepia mechanical gear diagrams on warm antique parchment"
                        data-img-tag={imageTagSketch}
                        loading="lazy"
                        decoding="async"
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            objectPosition: "92% 45%",
                            opacity: isCompact ? 0.25 : 0.52,
                        }}
                    />
                </div>
                {/* [IMG-DEV-YOUTH] + [FX-DEV-YOUTH-MOTION] Separate 2.5D Da Vinci headphone youth sketch floating over diagrams */}
                <div
                    ref={youthRef}
                    data-fx-tag="[FX-DEV-YOUTH-MOTION]"
                    style={{
                        position: "absolute",
                        right: isCompact ? "-12%" : "2%",
                        bottom: 0,
                        height: isCompact ? "72%" : "96%",
                        zIndex: 2,
                        pointerEvents: "none",
                        transition: "transform 220ms ease-out",
                        willChange: "transform",
                    }}
                >
                    <motion.img
                        src="https://framerusercontent.com/images/w5MMFw187k3whgwpFJbYTd9VHOA.webp"
                        alt="Da Vinci red-chalk portrait of youth wearing studio headphones"
                        data-img-tag="[IMG-DEV-YOUTH]"
                        loading="lazy"
                        decoding="async"
                        animate={animateOn ? { y: [0, -5, 0], rotate: [-0.4, 0.5, -0.4] } : undefined}
                        transition={{ duration: 6.4, repeat: Infinity, ease: "easeInOut" }}
                        style={{ height: "100%", width: "auto", display: "block", mixBlendMode: "multiply" }}
                    />
                </div>
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        background: "linear-gradient(90deg, rgba(247,247,238,0.96) 0%, rgba(247,247,238,0.82) 52%, rgba(247,247,238,0.12) 100%)",
                        pointerEvents: "none",
                    }}
                />

                {/* [FX-DEV-MOTES] Luminous white dust/orb particles drifting across Da Vinci cream parchment */}
                <div data-fx-tag="[FX-DEV-MOTES]" style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 2 }}>
                    {[
                        { x: "24%", y: "22%", r: 6, d: 0 },
                        { x: "42%", y: "68%", r: 5, d: 1.1 },
                        { x: "56%", y: "18%", r: 7, d: 0.5 },
                        { x: "66%", y: "74%", r: 5, d: 1.8 },
                        { x: "78%", y: "28%", r: 6, d: 0.9 },
                        { x: "88%", y: "62%", r: 5, d: 2.2 },
                    ].map((m, idx) => (
                        <motion.span
                            key={idx}
                            animate={animateOn ? { x: [0, 18, -8, 0], y: [0, -14, 6, 0], opacity: [0.35, 0.95, 0.35] } : undefined}
                            transition={{ duration: 7.5 + idx * 0.9, delay: m.d, repeat: Infinity, ease: "easeInOut" }}
                            style={{
                                position: "absolute",
                                left: m.x,
                                top: m.y,
                                width: m.r,
                                height: m.r,
                                borderRadius: "50%",
                                backgroundColor: "#FFFFFF",
                                boxShadow: "0 0 12px rgba(255,255,255,0.95), 0 0 4px rgba(144,144,131,0.35)",
                            }}
                        />
                    ))}
                </div>

                <div style={{ position: "relative", zIndex: 3, maxWidth: 660 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", color: "#909083", marginBottom: 14 }}>
                        CHAPTER XII · DA VINCI ENGINEERING EDITION
                    </div>
                    <h2 style={{ margin: 0, fontSize: isCompact ? 56 : "clamp(72px, 9.2vw, 152px)", fontWeight: 700, lineHeight: 0.9, letterSpacing: "-0.03em", color: "#292919" }}>
                        {chapterTitle}
                    </h2>
                    <p
                        style={{
                            marginTop: isCompact ? 20 : 30,
                            marginBottom: 0,
                            maxWidth: 590,
                            fontFamily: "'Instrument Serif', Georgia, serif",
                            fontSize: isCompact ? 26 : "clamp(28px, 2.2vw + 14px, 44px)",
                            lineHeight: 1.02,
                            letterSpacing: "-0.03em",
                            color: "#292919",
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
                                color: "#292919",
                            }}
                        >
                            {firstChar}
                        </span>
                        {restText}
                    </p>
                </div>
            </div>

            {/* 2. AGENTIC COMMERCE 4-CARD GRID */}
            <div style={{ padding: isCompact ? "12px 20px 44px 20px" : "12px 48px 56px 268px" }}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", color: "#909083", marginBottom: 16 }}>
                    AGENTIC COMMERCE · DEVELOPER PRIMITIVES
                </div>
                <div style={{ display: "grid", gridTemplateColumns: isCompact ? "1fr" : "1fr 1fr", gap: 14 }}>
                    {AGENTIC_DEV_CARDS.map((c) => (
                        <div key={c.title} style={{ backgroundColor: "#FFFFFF", border: "1px solid #DCDCD0", padding: 20 }}>
                            <div style={{ fontSize: 10, fontWeight: 700, color: "#909083", letterSpacing: "0.06em", marginBottom: 8 }}>{c.tag}</div>
                            <div style={{ fontSize: 19, fontWeight: 700, marginBottom: 6, letterSpacing: "-0.02em" }}>{c.title}</div>
                            <p style={{ margin: 0, fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 20, lineHeight: 1.08, color: "#5C5C4E" }}>{c.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* 3. FULL-BLEED DARK SPOTLIGHT: BUILD WITH FULL MCP SUPPORT */}
            <section
                data-fx-tag={effectTagMCP}
                data-nav-theme="dark"
                style={{
                    backgroundColor: "#141510",
                    color: "#F7F7EE",
                    padding: isCompact ? "44px 20px" : "60px 48px 60px 268px",
                    borderTop: "1px solid #292919",
                    borderBottom: "1px solid #292919",
                }}
            >
                <div style={{ maxWidth: 880 }}>
                    <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", color: "#D4AF37", marginBottom: 10 }}>
                        MODEL CONTEXT PROTOCOL · FIRST-CLASS SUPPORT
                    </div>
                    <h3 style={{ margin: 0, fontSize: isCompact ? 32 : 48, fontWeight: 700, lineHeight: 0.96, letterSpacing: "-0.03em", marginBottom: 16 }}>
                        Build with full MCP support
                    </h3>
                    <p style={{ margin: "0 0 24px 0", maxWidth: 620, fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 24, lineHeight: 1.08, color: "rgba(247,247,238,0.82)" }}>
                        Connect AI IDEs, autonomous shopping agents, and custom LLM workflows directly to typed Storefront, Checkout, and Admin schemas.
                    </p>

                    <div style={{ backgroundColor: "#0B0C08", border: "1px solid rgba(247,247,238,0.18)", padding: 18 }}>
                        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
                            {MCP_TOOLS.map((t, idx) => (
                                <button
                                    key={t.name}
                                    type="button"
                                    onClick={() => setMcpIdx(idx)}
                                    style={{
                                        border: idx === mcpIdx ? "1px solid #D4AF37" : "1px solid rgba(247,247,238,0.22)",
                                        backgroundColor: idx === mcpIdx ? "#D4AF37" : "transparent",
                                        color: idx === mcpIdx ? "#141510" : "#F7F7EE",
                                        borderRadius: 9999,
                                        padding: "5px 12px",
                                        fontSize: 11,
                                        fontWeight: 700,
                                        fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                                        cursor: "pointer",
                                    }}
                                >
                                    {t.name}()
                                </button>
                            ))}
                        </div>
                        <div style={{ fontSize: 10, fontWeight: 700, color: "#909083", letterSpacing: "0.06em", marginBottom: 6 }}>{curMcp.badge}</div>
                        <div style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: 12, color: "#F7F7EE", backgroundColor: "rgba(255,255,255,0.04)", padding: "10px 12px", marginBottom: 8, overflowX: "auto" }}>
                            {curMcp.payload}
                        </div>
                        <div style={{ fontSize: 12, fontWeight: 700, color: "#7CE8B2" }}>✓ {curMcp.result}</div>
                    </div>
                </div>
            </section>

            {/* 4. CORE PLATFORM 4 CARDS + 20-ITEM TECHNICAL DIRECTORY + MINIMAL WINTER '26 ENDING */}
            <div style={{ padding: isCompact ? "44px 20px 64px 20px" : "56px 48px 80px 268px", display: "flex", flexDirection: "column", gap: 40 }}>
                <div style={{ display: "grid", gridTemplateColumns: isCompact ? "1fr" : "1fr 1fr", gap: 14 }}>
                    {PLATFORM_CARDS.map((c) => (
                        <div key={c.title} style={{ backgroundColor: "#FFFFFF", border: "1px solid #DCDCD0", padding: 20 }}>
                            <div style={{ fontSize: 10, fontWeight: 700, color: "#909083", letterSpacing: "0.06em", marginBottom: 8 }}>{c.tag}</div>
                            <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}>{c.title}</div>
                            <div style={{ fontSize: 13, lineHeight: 1.4, color: "#5C5C4E" }}>{c.desc}</div>
                        </div>
                    ))}
                </div>

                <div>
                    <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", color: "#909083", marginBottom: 16 }}>
                        COMPLETE TECHNICAL DIRECTORY · CHAPTER XII
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: isCompact ? "1fr" : "1fr 1fr", gap: "15px 34px", borderTop: "1px solid #DCDCD0", paddingTop: 20 }}>
                        {DEV_DIR.map((item) => (
                            <div key={item.title}>
                                <div style={{ fontSize: 14, fontWeight: 700, color: "#292919" }}>{item.title} <span style={{ color: "#909083" }}>↗</span></div>
                                <div style={{ fontSize: 13, lineHeight: 1.35, color: "#909083", marginTop: 2 }}>{item.desc}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Minimal Winter '26 Ending (No heavy corporate footer) */}
                <div style={{ borderTop: "1px solid #DCDCD0", paddingTop: 26, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
                    <div style={{ fontSize: 12, color: "#909083" }}>
                        The Ren<em>ai</em>ssance Edition · Winter ’26 2D Clone · Chapters I–XII Complete
                    </div>
                    <button
                        type="button"
                        onClick={() => typeof window !== "undefined" && window.scrollTo({ top: 0, behavior: "smooth" })}
                        style={{
                            border: "none",
                            borderRadius: 9999,
                            backgroundColor: "#292919",
                            color: "#F7F7EE",
                            height: 36,
                            padding: "0 18px",
                            fontSize: 12,
                            fontWeight: 700,
                            cursor: "pointer",
                        }}
                    >
                        Back to navigation ↑
                    </button>
                </div>
            </div>
        </div>
    )
}

DeveloperStage.defaultProps = {
    sketchImage: "https://framerusercontent.com/images/5lrhi3cpeSYnZ6XS13OUwCNhKoo.jpg",
    chapterTitle: "Developer",
    leadText: "Build agentic storefronts, WebAssembly functions, and MCP integrations on the fastest commerce stack ever engineered.",
    imageTagSketch: "[IMG-DEV-SKETCH]",
    effectTagSketch: "[FX-DEV-SKETCHBOOK]",
    effectTagMCP: "[FX-DEV-MCP-SPOTLIGHT]",
}

addPropertyControls(DeveloperStage, {
    sketchImage: { type: ControlType.Image, title: "Da Vinci Sketch" },
    chapterTitle: { type: ControlType.String, title: "Title", defaultValue: "Developer" },
    leadText: { type: ControlType.String, title: "Lead Quote", displayTextArea: true, defaultValue: "Build agentic storefronts, WebAssembly functions, and MCP integrations on the fastest commerce stack ever engineered." },
    imageTagSketch: { type: ControlType.String, title: "Tag: Sketch IMG", defaultValue: "[IMG-DEV-SKETCH]" },
    effectTagSketch: { type: ControlType.String, title: "Tag: Sketch FX", defaultValue: "[FX-DEV-SKETCHBOOK]" },
    effectTagMCP: { type: ControlType.String, title: "Tag: MCP FX", defaultValue: "[FX-DEV-MCP-SPOTLIGHT]" },
})
