import * as React from "react"
import OrganicTornEdge from "./OrganicTornEdge.tsx"
import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { addPropertyControls, ControlType, RenderTarget } from "../lib/framer-shim"
import { useInViewport } from "./useInViewport.tsx"

const BOOK_PAGES = [
    { sku: "MVSE-01", name: "Checkered Cruiser Deck", price: "$88", stock: "In stock · NYC" },
    { sku: "MVSE-02", name: "Burnished Gold Trucks", price: "$64", stock: "In stock · LA" },
    { sku: "MVSE-03", name: "Renaissance Velvet Hoodie", price: "$145", stock: "Low stock · 4 left" },
]

const AGENTIC_DUST_MOTES = [
    { x: "52%", y: "22%", s: 2.2, dx: 14, dy: -26, d: 6.4, del: 0.0 },
    { x: "58%", y: "38%", s: 3.0, dx: -10, dy: -32, d: 7.8, del: 0.6 },
    { x: "63%", y: "18%", s: 1.8, dx: 12, dy: -22, d: 5.9, del: 1.1 },
    { x: "67%", y: "48%", s: 2.6, dx: 16, dy: -30, d: 8.2, del: 0.3 },
    { x: "71%", y: "28%", s: 3.4, dx: -12, dy: -28, d: 7.1, del: 1.8 },
    { x: "75%", y: "62%", s: 2.0, dx: 10, dy: -34, d: 6.8, del: 0.9 },
    { x: "79%", y: "16%", s: 2.4, dx: -8, dy: -24, d: 7.4, del: 2.2 },
    { x: "83%", y: "42%", s: 3.2, dx: 14, dy: -32, d: 8.6, del: 0.4 },
    { x: "88%", y: "26%", s: 2.0, dx: -14, dy: -26, d: 6.2, del: 1.5 },
    { x: "91%", y: "54%", s: 2.8, dx: 10, dy: -28, d: 7.5, del: 2.6 },
    { x: "56%", y: "68%", s: 2.2, dx: 12, dy: -30, d: 6.9, del: 1.3 },
    { x: "65%", y: "74%", s: 3.0, dx: -10, dy: -34, d: 8.0, del: 0.7 },
    { x: "73%", y: "44%", s: 1.8, dx: 8, dy: -20, d: 5.5, del: 2.0 },
    { x: "81%", y: "70%", s: 2.6, dx: -12, dy: -28, d: 7.2, del: 1.0 },
    { x: "86%", y: "34%", s: 2.2, dx: 12, dy: -26, d: 6.6, del: 2.4 },
    { x: "61%", y: "56%", s: 3.4, dx: 14, dy: -36, d: 8.9, del: 1.7 },
    { x: "70%", y: "14%", s: 2.0, dx: -8, dy: -22, d: 6.1, del: 0.5 },
    { x: "77%", y: "52%", s: 2.4, dx: 10, dy: -26, d: 7.0, del: 2.9 },
    { x: "84%", y: "19%", s: 1.8, dx: -10, dy: -24, d: 6.3, del: 1.2 },
    { x: "93%", y: "39%", s: 2.6, dx: -12, dy: -30, d: 7.7, del: 0.2 },
]

const STREAM_REPLY = "Found mvse Renaissance Deck ($88) in stock at your SoHo flagship — ready for instant Shop Pay checkout."

interface Props {
    arcadeImage?: string
    chapterTitle: string
    leadText: string
    featureTitle: string
    imageTagAgentic?: string
    effectTagBookGlow?: string
    effectTagBookFlip?: string
    effectTagStream?: string
    effectTagTooltip?: string
    enableMotion: boolean
    style?: React.CSSProperties
}

/**
 * Chapter II (#agentic) v2 — Chiaroscuro Stone Arcade + 2D Flipping Catalog Book + Live AI Chat Streaming
 * Tags: [IMG-AGENTIC-BG], [FX-AGENTIC-GLOW], [FX-AGENTIC-BOOK-FLIP], [FX-AGENTIC-STREAM], [FX-INLINE-TOOLTIP]
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight fixed
 */
export default function AgenticStage(props: Props) {
    const {
        arcadeImage,
        chapterTitle,
        leadText,
        featureTitle,
        imageTagAgentic = "[IMG-AGENTIC-BG]",
        effectTagBookGlow = "[FX-AGENTIC-GLOW]",
        effectTagBookFlip = "[FX-AGENTIC-BOOK-FLIP]",
        effectTagStream = "[FX-AGENTIC-STREAM]",
        effectTagTooltip = "[FX-INLINE-TOOLTIP]",
        enableMotion,
    } = props

    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const rootRef = useRef<HTMLDivElement>(null)
    const revealWrapRef = useRef<HTMLDivElement>(null)

    // Zero-JS GPU sticky handled natively by CSS position: sticky
    const bgParallaxRef = useRef<HTMLDivElement>(null)
    const catParallaxRef = useRef<HTMLDivElement>(null)
    const inView = useInViewport(rootRef, "260px")
    const [tooltipOpen, setTooltipOpen] = useState(false)
    const [pageIdx, setPageIdx] = useState(0)
    const [typedCount, setTypedCount] = useState(STREAM_REPLY.length)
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

    // Auto-flip catalog book pages in preview
    useEffect(() => {
        if (isCanvas || !enableMotion || !inView) return
        const id = setInterval(() => {
            setPageIdx((p) => (p + 1) % BOOK_PAGES.length)
        }, 3200)
        return () => clearInterval(id)
    }, [isCanvas, enableMotion, inView])

    // Live AI streaming text loop
    useEffect(() => {
        if (isCanvas || !enableMotion || !inView) {
            setTypedCount(STREAM_REPLY.length)
            return
        }
        let i = 0
        let pauseTicks = 0
        const id = setInterval(() => {
            if (i < STREAM_REPLY.length) {
                i += 2
                setTypedCount(Math.min(i, STREAM_REPLY.length))
            } else {
                pauseTicks += 1
                if (pauseTicks > 42) {
                    i = 0
                    pauseTicks = 0
                    setTypedCount(0)
                }
            }
        }, 55)
        return () => clearInterval(id)
    }, [isCanvas, enableMotion, inView])

    const animateOn = enableMotion && !isCanvas && inView
    const firstChar = leadText ? leadText.charAt(0) : "R"
    const restText = leadText ? leadText.slice(1) : ""
    const curPage = BOOK_PAGES[pageIdx] || BOOK_PAGES[0]

    return (
        <div
            ref={rootRef}
            onMouseMove={(e) => {
                if (!animateOn) return
                const r = e.currentTarget.getBoundingClientRect()
                const mx = (e.clientX - r.left) / r.width - 0.5
                const my = (e.clientY - r.top) / r.height - 0.5
                if (bgParallaxRef.current) bgParallaxRef.current.style.transform = "translate3d(" + (-mx * 14).toFixed(1) + "px," + (-my * 9).toFixed(1) + "px,0)"
                if (catParallaxRef.current) catParallaxRef.current.style.transform = "translate3d(" + (mx * 16).toFixed(1) + "px," + (my * 8).toFixed(1) + "px,0)"
            }}
            style={{
                position: "relative",
                width: "100%",
                height: "100%",
                minHeight: 880,
                backgroundColor: "#08080A",
                color: "#F7F7EE",
                overflow: "hidden",
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                ...props.style,
            }}
        >
            {/* Revealed directly underneath the rising bottom torn-paper edge of Sidekick Parchment (JBw0c7vWJ) */}

            <div ref={revealWrapRef} style={{ position: isCanvas ? "relative" : "sticky", top: 0, width: "100%", height: "100%", overflow: "hidden" }}>
            {/* Layer 1: Clean 2D Chiaroscuro Stone Arcade Background [IMG-AGENTIC-BG] */}
            <div ref={bgParallaxRef} style={{ position: "absolute", inset: "-3%", transition: "transform 0.25s ease-out" }}>
                <motion.div
                    animate={{ scale: 1.02 }}
                    transition={{ scale: { duration: 12, repeat: Infinity, ease: "easeInOut" } }}
                    style={{ position: "absolute", inset: 0 }}
                >
                    <img decoding="async"
                        src={arcadeImage}
                        alt="Vaulted Renaissance stone arcade background"
                        data-img-tag={imageTagAgentic}
                        loading="lazy"
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            objectPosition: isCompact ? "72% 65%" : "78% 58%",
                            display: "block",
                        }}
                    />
                    <div
                        style={{
                            position: "absolute",
                            inset: 0,
                            background: isCompact
                                ? "linear-gradient(180deg, rgba(8,8,10,0.82) 0%, rgba(8,8,10,0.42) 55%, rgba(8,8,10,0.86) 100%)"
                                : "linear-gradient(90deg, rgba(8,8,10,0.84) 0%, rgba(8,8,10,0.44) 50%, rgba(8,8,10,0.14) 100%)",
                        }}
                    />
                </motion.div>
            </div>

            {/* Layer 2 (BEHIND CAT): Chiaroscuro Cathedral Light Shafts + Back-Plane Golden Dust [FX-AGENTIC-LIGHTING][FX-AGENTIC-DUST-BEAM] */}
            <div
                data-fx-tag="[FX-AGENTIC-LIGHTING]"
                style={{
                    position: "absolute",
                    inset: "-2%",
                    zIndex: 2,
                    pointerEvents: "none",
                    overflow: "hidden",
                }}
            >
                {/* Primary warm chiaroscuro cathedral sunlight shaft breathing behind the tabby cat */}
                <motion.div
                    animate={animateOn ? { opacity: [0.18, 0.38, 0.22, 0.34, 0.18], x: [0, 14, -4, 10, 0] } : { opacity: 0.22 }}
                    transition={{ duration: 8.2, repeat: Infinity, ease: "easeInOut" }}
                    style={{
                        position: "absolute",
                        right: "4%",
                        top: "-12%",
                        width: "48%",
                        height: "126%",
                        background:
                            "linear-gradient(126deg, rgba(255,214,142,0) 14%, rgba(255,212,138,0.26) 46%, rgba(255,190,104,0.12) 64%, rgba(255,180,90,0) 84%)",
                        mixBlendMode: "screen",
                    }}
                />

                {/* Secondary narrow sunbeam slicing across the vaulted arch */}
                <motion.div
                    animate={animateOn ? { opacity: [0.1, 0.28, 0.1], x: [8, -10, 8] } : { opacity: 0.12 }}
                    transition={{ duration: 10.5, repeat: Infinity, ease: "easeInOut" }}
                    style={{
                        position: "absolute",
                        right: "20%",
                        top: "-10%",
                        width: "26%",
                        height: "120%",
                        background:
                            "linear-gradient(122deg, rgba(255,228,174,0) 20%, rgba(255,224,162,0.22) 50%, rgba(255,196,120,0) 80%)",
                        mixBlendMode: "screen",
                    }}
                />

                {/* Back-plane golden dust motes drifting BEHIND the cat */}
                <div data-fx-tag="[FX-AGENTIC-DUST-BEAM]" style={{ position: "absolute", inset: 0 }}>
                    {AGENTIC_DUST_MOTES.slice(0, 11).map((m, idx) => (
                        <motion.span
                            key={idx}
                            animate={
                                animateOn
                                    ? {
                                          x: [0, m.dx, m.dx * 0.4, 0],
                                          y: [0, m.dy, m.dy * 1.35, 0],
                                          opacity: [0.08, 0.78, 0.28, 0.08],
                                          scale: [0.75, 1.22, 0.9, 0.75],
                                      }
                                    : { opacity: 0.2 }
                            }
                            transition={{
                                duration: m.d,
                                delay: m.del,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            style={{
                                position: "absolute",
                                left: m.x,
                                top: m.y,
                                width: m.s,
                                height: m.s,
                                borderRadius: "50%",
                                backgroundColor: "#FFE8B8",
                                boxShadow: "0 0 8px 1px rgba(255, 212, 132, 0.72)",
                            }}
                        />
                    ))}
                </div>
            </div>

            {/* Layer 3 (SUBJECT): Separated Full-Body Renaissance Tabby Cat 2.5D [IMG-AGENTIC-CAT][FX-AGENTIC-CAT-MOTION] */}
            <div
                ref={catParallaxRef}
                data-img-tag="[IMG-AGENTIC-CAT]"
                data-fx-tag="[FX-AGENTIC-CAT-MOTION]"
                style={{
                    position: "absolute",
                    right: isCompact ? "-2%" : "5.5%",
                    bottom: isCompact ? "2%" : "-1%",
                    height: isCompact ? "52%" : "69%",
                    zIndex: 3,
                    pointerEvents: "none",
                    transition: "transform 220ms ease-out",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "flex-end",
                }}
            >
                <motion.img
                    src="./agentic-cat-fg.webp"
                    alt="Isolated Renaissance ginger tabby cat sitting on the carved stone ledge"
                    decoding="async"
                    animate={
                        animateOn
                            ? {
                                  scaleY: [1, 1.022, 1],
                                  rotate: [0, 0.95, -0.55, 0],
                              }
                            : { scaleY: 1, rotate: 0 }
                    }
                    transition={{
                        scaleY: { duration: 4.8, repeat: Infinity, ease: "easeInOut" },
                        rotate: { duration: 7.2, repeat: Infinity, ease: "easeInOut" },
                    }}
                    style={{
                        height: "100%",
                        width: "auto",
                        display: "block",
                        transformOrigin: "44% 82%",
                        filter: "drop-shadow(-12px 18px 24px rgba(0, 0, 0, 0.68))",
                    }}
                />
            </div>

            {/* Layer 4 (IN FRONT OF CAT): Foreground Golden Dust + Flickering Candlelight Aura [FX-AGENTIC-GLOW] */}
            <div style={{ position: "absolute", inset: 0, zIndex: 3, pointerEvents: "none", overflow: "hidden" }}>
                {AGENTIC_DUST_MOTES.slice(11).map((m, idx) => (
                    <motion.span
                        key={idx}
                        animate={
                            animateOn
                                ? {
                                      x: [0, m.dx * 1.25, m.dx * 0.5, 0],
                                      y: [0, m.dy * 1.15, m.dy * 1.5, 0],
                                      opacity: [0.1, 0.92, 0.36, 0.1],
                                      scale: [0.85, 1.38, 0.95, 0.85],
                                  }
                                : { opacity: 0.22 }
                        }
                        transition={{
                            duration: m.d * 0.92,
                            delay: m.del,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        style={{
                            position: "absolute",
                            left: m.x,
                            top: m.y,
                            width: m.s + 0.6,
                            height: m.s + 0.6,
                            borderRadius: "50%",
                            backgroundColor: "#FFF2CE",
                            boxShadow: "0 0 10px 1.5px rgba(255, 214, 134, 0.85)",
                        }}
                    />
                ))}
            </div>

            {/* Animated Multi-Layer Candlelight & Open Book Aura [FX-AGENTIC-CANDLE-FLICKER] */}
            <motion.div
                data-fx-tag={effectTagBookGlow}
                animate={
                    animateOn
                        ? {
                              opacity: [0.44, 0.8, 0.52, 0.88, 0.6, 0.44],
                              scale: [0.96, 1.07, 0.99, 1.1, 1.02, 0.96],
                          }
                        : { opacity: 0.55 }
                }
                transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
                style={{
                    position: "absolute",
                    right: isCompact ? "10%" : "22%",
                    bottom: isCompact ? "6%" : "14%",
                    width: 340,
                    height: 270,
                    borderRadius: "50%",
                    background:
                        "radial-gradient(circle, rgba(255,210,122,0.54) 0%, rgba(255,156,74,0.22) 44%, rgba(255,42,133,0.10) 62%, rgba(8,8,10,0) 78%)",
                    mixBlendMode: "screen",
                    pointerEvents: "none",
                    zIndex: 3,
                }}
            />

            {/* Content Container */}
            <div
                style={{
                    position: "relative",
                    zIndex: 4,
                    padding: isCompact ? "64px 20px 64px 20px" : "84px 48px 74px 268px",
                    maxWidth: 1320,
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                }}
            >
                <div>
                    <h2 style={{ margin: 0, fontSize: isCompact ? 68 : "clamp(72px, 9.5vw, 152px)", fontWeight: 700, lineHeight: 0.9, letterSpacing: "-0.03em", color: "#F7F7EE" }}>
                        {chapterTitle}
                    </h2>

                    <p
                        style={{
                            marginTop: isCompact ? 22 : 34,
                            marginBottom: 0,
                            maxWidth: 640,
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
                </div>

                {/* Feature Split: Agentic Storefronts + 2D Flipping Catalog Book + Streaming AI Checkout */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: isCompact ? "1fr" : "1.05fr 0.95fr",
                        gap: isCompact ? 18 : 28,
                        alignItems: "end",
                        maxWidth: 880,
                        marginTop: 32,
                    }}
                >
                    <div
                        style={{
                            backgroundColor: "rgba(18, 19, 13, 0.74)",
                            border: "1px solid rgba(247, 247, 238, 0.16)",
                            padding: isCompact ? 18 : 22,
                        }}
                    >
                        <h3 style={{ margin: 0, fontSize: isCompact ? 24 : 28, fontWeight: 700, lineHeight: 0.98, letterSpacing: "-0.03em", color: "#F7F7EE", marginBottom: 10 }}>
                            {featureTitle}
                        </h3>

                        <p style={{ margin: 0, fontFamily: "'Instrument Serif', Georgia, serif", fontSize: isCompact ? 20 : 23, lineHeight: 1.08, color: "rgba(247, 247, 238, 0.9)" }}>
                            Syndicate your verified catalog, pricing, and instant checkout into{" "}
                            <span
                                data-fx-tag={effectTagTooltip}
                                onMouseEnter={() => setTooltipOpen(true)}
                                onMouseLeave={() => setTooltipOpen(false)}
                                onClick={() => setTooltipOpen((v) => !v)}
                                style={{ position: "relative", display: "inline-block", borderBottom: "1px dashed #FF2A85", color: "#FFFFFF", cursor: "pointer" }}
                            >
                                AI chats
                                <AnimatePresence>
                                    {tooltipOpen && (
                                        <motion.span
                                            initial={{ opacity: 0, y: 6 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 4 }}
                                            style={{
                                                position: "absolute", bottom: "125%", left: 0, width: 230,
                                                padding: "10px 12px", backgroundColor: "#FFFFFF", color: "#292919",
                                                fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 11, fontWeight: 600,
                                                lineHeight: 1.35, boxShadow: "0 14px 30px rgba(0,0,0,0.4)", zIndex: 10,
                                            }}
                                        >
                                            ChatGPT, Perplexity, Microsoft Copilot &amp; custom shopping agents
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </span>{" "}
                            with zero extra integration code.
                        </p>

                        {/* 2D Animated Flipping Catalog Book Widget [FX-AGENTIC-BOOK-FLIP] */}
                        <div
                            data-fx-tag={effectTagBookFlip}
                            onClick={() => setPageIdx((p) => (p + 1) % BOOK_PAGES.length)}
                            style={{
                                marginTop: 16,
                                perspective: 800,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: 12,
                                padding: "10px 12px",
                                backgroundColor: "rgba(247, 247, 238, 0.06)",
                                border: "1px solid rgba(255, 216, 138, 0.25)",
                                cursor: "pointer",
                            }}
                        >
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={curPage.sku}
                                    initial={isCanvas ? false : { rotateY: -78, opacity: 0 }}
                                    animate={{ rotateY: 0, opacity: 1 }}
                                    exit={isCanvas ? undefined : { rotateY: 78, opacity: 0 }}
                                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                                    style={{ transformOrigin: "left center" }}
                                >
                                    {/* [FX-AGENTIC-FLOATING-CARDS] Floating 2D product cards hovering above the flipping Catalog Folio */}
                    <div
                        data-fx-tag="[FX-AGENTIC-FLOATING-CARDS]"
                        style={{
                            display: "flex",
                            gap: 10,
                            marginBottom: 12,
                            flexWrap: "wrap",
                        }}
                    >
                        {[
                            { name: "MVSE Teal Cap", price: "$38", dot: "#14B8A6", delay: 0 },
                            { name: "Oxblood Knit", price: "$94", dot: "#BE123C", delay: 0.4 },
                            { name: "Maple Deck 8.25", price: "$88", dot: "#FF2A85", delay: 0.8 },
                        ].map((card, cIdx) => {
                            const isSelected = cIdx === pageIdx % 3
                            return (
                                <motion.div
                                    key={card.name}
                                    animate={
                                        animateOn
                                            ? {
                                                  y: isSelected ? [-6, -12, -6] : [0, -5, 0],
                                                  rotate: isSelected ? [0, -1.5, 0] : [0, 1, 0],
                                              }
                                            : undefined
                                    }
                                    transition={{ duration: 3.4, delay: card.delay, repeat: Infinity, ease: "easeInOut" }}
                                    onClick={() => setPageIdx(cIdx)}
                                    style={{
                                        cursor: "pointer",
                                        padding: "7px 11px",
                                        borderRadius: 10,
                                        backgroundColor: isSelected ? "#F7F7EE" : "rgba(247,247,238,0.12)",
                                        color: isSelected ? "#292919" : "#F7F7EE",
                                        border: isSelected ? "1px solid #F7F7EE" : "1px solid rgba(247,247,238,0.22)",
                                        boxShadow: isSelected ? "0 10px 24px rgba(255,42,133,0.24)" : "none",
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 7,
                                        fontSize: 11,
                                        fontWeight: 700,
                                    }}
                                >
                                    <span style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: card.dot, display: "inline-block" }} />
                                    <span>{card.name}</span>
                                    <span style={{ opacity: 0.65 }}>{card.price}</span>
                                </motion.div>
                            )
                        })}
                    </div>
                    <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.08em", color: "#FFD88A" }}>
                                        CATALOG FOLIO · {curPage.sku} ({pageIdx + 1}/3)
                                    </div>
                                    <div style={{ fontSize: 13, fontWeight: 700, color: "#F7F7EE", marginTop: 2 }}>
                                        {curPage.name} · {curPage.price}
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                            <span style={{ fontSize: 10, fontWeight: 700, color: "rgba(247,247,238,0.65)", whiteSpace: "nowrap" }}>
                                Flip page ↻
                            </span>
                        </div>
                    </div>

                    {/* Live Streaming AI Checkout Mockup [FX-AGENTIC-STREAM] */}
                    <motion.div
                        data-fx-tag={effectTagStream}
                        whileHover={isCanvas ? undefined : { y: -4 }}
                        transition={{ type: "spring", stiffness: 240, damping: 20 }}
                        style={{
                            backgroundColor: "#FFFFFF",
                            color: "#292919",
                            border: "1px solid #DCDCD0",
                            padding: 16,
                            boxShadow: "0 22px 44px rgba(0, 0, 0, 0.52)",
                        }}
                    >
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                            <span style={{ fontSize: 10, fontWeight: 700, color: "#909083", letterSpacing: "0.06em" }}>
                                AGENTIC CHECKOUT · LIVE STREAM
                            </span>
                            <span style={{ width: 7, height: 7, borderRadius: "50%", backgroundColor: "#16A34A" }} />
                        </div>
                        <div style={{ fontSize: 12, fontWeight: 600, backgroundColor: "#F7F7EE", padding: "8px 10px", marginBottom: 8 }}>
                            “Find me a pink checkered cruiser deck in stock near NYC.”
                        </div>
                        <div style={{ fontSize: 12, lineHeight: 1.4, color: "#5C5C4E", minHeight: 36, marginBottom: 10 }}>
                            {STREAM_REPLY.slice(0, typedCount)}
                            {animateOn && typedCount < STREAM_REPLY.length && (
                                <span style={{ display: "inline-block", width: 6, height: 12, backgroundColor: "#FF2A85", marginLeft: 2, verticalAlign: "middle" }} />
                            )}
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, paddingTop: 8, borderTop: "1px solid #DCDCD0" }}>
                            <div>
                                <div style={{ fontSize: 13, fontWeight: 700 }}>mvse Renaissance Deck</div>
                                <div style={{ fontSize: 11, color: "#5C5C4E" }}>Verified inventory · $88</div>
                            </div>
                            <span style={{ padding: "6px 12px", borderRadius: 9999, backgroundColor: "#292919", color: "#F7F7EE", fontSize: 11, fontWeight: 700, whiteSpace: "nowrap" }}>
                                Buy now
                            </span>
                        </div>
                    </motion.div>
                </div>
            </div>
            </div>
        </div>
    )
}

AgenticStage.defaultProps = {
    arcadeImage: "./agentic-arcade-clean-bg.webp",
    chapterTitle: "Agentic",
    leadText: "Reach customers everywhere AI conversations happen — turning discovery directly into checkout.",
    featureTitle: "Shopify Agentic Storefronts",
    imageTagAgentic: "[IMG-AGENTIC-BG]",
    effectTagBookGlow: "[FX-AGENTIC-GLOW]",
    effectTagBookFlip: "[FX-AGENTIC-BOOK-FLIP]",
    effectTagStream: "[FX-AGENTIC-STREAM]",
    effectTagTooltip: "[FX-INLINE-TOOLTIP]",
    enableMotion: true,
}

addPropertyControls(AgenticStage, {
    arcadeImage: { type: ControlType.Image, title: "Arcade 2D Art" },
    chapterTitle: { type: ControlType.String, title: "Title", defaultValue: "Agentic" },
    leadText: {
        type: ControlType.String,
        title: "Lead Quote",
        displayTextArea: true,
        defaultValue: "Reach customers everywhere AI conversations happen — turning discovery directly into checkout.",
    },
    featureTitle: { type: ControlType.String, title: "Feature Title", defaultValue: "Shopify Agentic Storefronts" },
    imageTagAgentic: { type: ControlType.String, title: "Tag: Arcade IMG", defaultValue: "[IMG-AGENTIC-BG]" },
    effectTagBookGlow: { type: ControlType.String, title: "Tag: Glow FX", defaultValue: "[FX-AGENTIC-GLOW]" },
    effectTagBookFlip: { type: ControlType.String, title: "Tag: Book Flip", defaultValue: "[FX-AGENTIC-BOOK-FLIP]" },
    effectTagStream: { type: ControlType.String, title: "Tag: AI Stream", defaultValue: "[FX-AGENTIC-STREAM]" },
    effectTagTooltip: { type: ControlType.String, title: "Tag: Tooltip FX", defaultValue: "[FX-INLINE-TOOLTIP]" },
    enableMotion: { type: ControlType.Boolean, title: "2.5D Motion", defaultValue: true },
})
