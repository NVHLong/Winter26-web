import * as React from "react"
import OrganicTornEdge from "./OrganicTornEdge.tsx"
import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { addPropertyControls, ControlType, RenderTarget } from "../lib/framer-shim"

const ORBIT_CSS = "@keyframes sidekickOrbit3D { 0% { offset-distance: 0%; z-index: 5; transform: scale(1.2); opacity: 1; } 49% { z-index: 5; transform: scale(0.95); opacity: 0.92; } 50% { offset-distance: 50%; z-index: 2; transform: scale(0.74); opacity: 0.45; } 95% { z-index: 2; transform: scale(0.92); opacity: 0.75; } 100% { offset-distance: 100%; z-index: 5; transform: scale(1.2); opacity: 1; } }"

const CHAPTERS = [
    { id: "sidekick", label: "Sidekick", roman: "I" },
    { id: "agentic", label: "Agentic", roman: "II" },
    { id: "online", label: "Online", roman: "III" },
    { id: "retail", label: "Retail", roman: "IV" },
    { id: "marketing", label: "Marketing", roman: "V" },
    { id: "checkout", label: "Checkout", roman: "VI" },
    { id: "operations", label: "Operations", roman: "VII" },
    { id: "shop-app", label: "Shop app", roman: "VIII" },
    { id: "b2b", label: "B2B", roman: "IX" },
    { id: "finance", label: "Finance", roman: "X" },
    { id: "shipping", label: "Shipping", roman: "XI" },
    { id: "developer", label: "Developer", roman: "XII" },
]

const PULSE_CARDS = [
    { tag: "INVENTORY", dot: "#FF2A85", title: "Restock mvse Deck", metric: "+34% velocity", spark: "M2 20 L14 17 L26 14 L38 15 L50 8 L62 4", baseRot: -12, baseX: -26, baseY: 16 },
    { tag: "CAMPAIGN", dot: "#6D28D9", title: "Winter ’26 Drop", metric: "3 VIP segments", spark: "M2 18 L14 14 L26 16 L38 10 L50 7 L62 5", baseRot: -6, baseX: -12, baseY: 6 },
    { tag: "CONVERSION", dot: "#D4AF37", title: "Shop Pay Express", metric: "4.2% (+18%)", spark: "M2 21 L14 19 L26 15 L38 11 L50 6 L62 3", baseRot: 0, baseX: 0, baseY: 0 },
    { tag: "MARGIN", dot: "#134E4A", title: "Bundle Trucks", metric: "+$18.40 AOV", spark: "M2 19 L14 16 L26 17 L38 12 L50 9 L62 4", baseRot: 6, baseX: 12, baseY: 6 },
    { tag: "MARKETS", dot: "#8B1E24", title: "EU & JP Pricing", metric: "12 locales live", spark: "M2 22 L14 18 L26 14 L38 13 L50 7 L62 2", baseRot: 12, baseX: 26, baseY: 16 },
]

function seeded(i: number): number {
    const x = Math.sin(i * 127.1 + 311.7) * 43758.5453
    return x - Math.floor(x)
}

interface Props {
    backdropImage?: string
    leftCharacterImage?: string
    rightCharacterImage?: string
    leftContourImage?: string
    rightContourImage?: string
    skateboardInitialImage?: string
    skateboardUprightImage?: string
    foregroundBlossomsImage?: string
    scholarCutoutImage?: string
    subtitle: string
    sidekickLead: string
    enableIntroCurtain: boolean
    showDustMotes: boolean
    enableMotion: boolean
    canvasPreview: "live" | "hero" | "touch-ignite" | "paper-burn" | "chalk-reveal" | "sidekick"
    imageTagBackdrop?: string
    imageTagCharLeft?: string
    imageTagCharRight?: string
    imageTagSkateInitial?: string
    imageTagSkateUpright?: string
    imageTagBlossoms?: string
    imageTagScholar?: string
    effectTagIntro?: string
    effectTagPaperBurn?: string
    effectTagChalkContour?: string
    effectTagStarMap?: string
    effectTagScholarZoom?: string
    style?: React.CSSProperties
}

/**
 * Hero -> Sidekick v4:
 * - Skateboard morphs from classic angled checkered deck (at Hero 0%) -> upright black griptape deck with neon-pink wheels close under Adam's sneakers as characters approach
 * - Pure Organic Paper-Burn Light Dissolve right at the near-touch gap between fingertips (SVG fractalNoise + displacementMap — ZERO circular dots, ZERO star flares in burn!)
 * - Retains natural Chalk-White Engraving Contours [FX-CHALK-CONTOUR] as Hero dissolves into Chapter I Twinkling Star Map & +10% Zoom-Settling Sidekick Scholar
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight fixed
 */
export default function RenaissanceHeroStage(props: Props) {
    const {
        backdropImage,
        leftCharacterImage,
        rightCharacterImage,
        leftContourImage,
        rightContourImage,
        skateboardInitialImage,
        skateboardUprightImage,
        foregroundBlossomsImage,
        scholarCutoutImage,
        subtitle,
        sidekickLead,
        enableIntroCurtain,
        showDustMotes,
        enableMotion,
        canvasPreview,
        imageTagBackdrop = "[IMG-HERO-BG]",
        imageTagCharLeft = "[IMG-HERO-CHAR-L]",
        imageTagCharRight = "[IMG-HERO-CHAR-R]",
        imageTagSkateInitial = "[IMG-HERO-SKATE-OLD]",
        imageTagSkateUpright = "[IMG-HERO-SKATE]",
        imageTagBlossoms = "[IMG-HERO-FG-BLOSSOMS]",
        imageTagScholar = "[IMG-SIDEKICK-SCHOLAR]",
        effectTagIntro = "[FX-INTRO-CURTAIN]",
        effectTagPaperBurn = "[FX-PAPER-BURN-DISSOLVE]",
        effectTagChalkContour = "[FX-CHALK-CONTOUR]",
        effectTagStarMap = "[FX-STARMAP-TWINKLE]",
        effectTagScholarZoom = "[FX-SCHOLAR-ZOOM-SETTLE]",
    } = props

    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const forceStaticPhase = canvasPreview !== "live"

    const trackRef = useRef<HTMLDivElement>(null)
    const stageRef = useRef<HTMLDivElement>(null)
    const dustCanvasRef = useRef<HTMLCanvasElement>(null)
    const starCanvasRef = useRef<HTMLCanvasElement>(null)

    const [stageSize, setStageSize] = useState({ w: 1200, h: 900 })
    const [mouse, setMouse] = useState({ x: 0, y: 0 })
    const [liveScrollP, setLiveScrollP] = useState(0)
    const [introStage, setIntroStage] = useState<"curtain" | "reveal" | "done">(
        isCanvas || forceStaticPhase || !enableIntroCurtain ? "done" : "curtain"
    )
    const [introKey, setIntroKey] = useState(0)
    const [hoveredCard, setHoveredCard] = useState<number | null>(null)

    const isCompact = stageSize.w < 760
    const animateOn = enableMotion && !isCanvas

    const scrollP = forceStaticPhase
        ? canvasPreview === "hero"
            ? 0
            : canvasPreview === "touch-ignite"
              ? 0.31
              : canvasPreview === "paper-burn"
                ? 0.50
                : canvasPreview === "chalk-reveal"
                  ? 0.72
                  : 1
        : isCanvas
          ? 0
          : liveScrollP

    useEffect(() => {
        const measure = () => {
            const el = stageRef.current || trackRef.current
            if (!el) return
            const w = el.offsetWidth || (typeof window !== "undefined" ? window.innerWidth : 1200)
            const h = isCanvas
                ? 920
                : typeof window !== "undefined"
                  ? window.innerHeight
                  : 900
            setStageSize({ w, h })
        }
        measure()
        if (typeof window !== "undefined") {
            window.addEventListener("resize", measure)
            return () => window.removeEventListener("resize", measure)
        }
    }, [isCanvas])

    useEffect(() => {
        if (isCanvas || forceStaticPhase || !enableIntroCurtain) {
            setIntroStage("done")
            return
        }
        setIntroStage("curtain")
        const t1 = setTimeout(() => setIntroStage("reveal"), 950)
        const t2 = setTimeout(() => setIntroStage("done"), 1950)
        return () => {
            clearTimeout(t1)
            clearTimeout(t2)
        }
    }, [isCanvas, forceStaticPhase, enableIntroCurtain, introKey])

    useEffect(() => {
        if (isCanvas || typeof window === "undefined") return
        let rafId = 0
        let lastP = -1
        let wasHidden = false
        const run = () => {
            rafId = 0
            const track = trackRef.current
            if (!track) return
            const rect = track.getBoundingClientRect()
            const vh = window.innerHeight || 900
            const stageEl = stageRef.current
            if (rect.bottom < -180) {
                if (!wasHidden) {
                    if (stageEl) stageEl.style.visibility = "hidden"
                    if (lastP !== 1) { lastP = 1; setLiveScrollP(1) }
                    wasHidden = true
                }
                return
            }
            wasHidden = false
            const scrollable = Math.max(track.offsetHeight - vh, 1)
            const p = Math.min(Math.max(-rect.top / scrollable, 0), 1)
            if (Math.abs(p - lastP) > 0.0025) {
                lastP = p
                setLiveScrollP(p)
            }
            // Pure CSS position:sticky handles pinning on GPU compositor — only hide when scrolled far past Hero!
            if (stageEl) {
                stageEl.style.visibility = rect.bottom < -180 ? "hidden" : "visible"
            }
        }
        const onScroll = () => {
            if (!rafId) rafId = requestAnimationFrame(run)
        }
        run()
        window.addEventListener("scroll", onScroll, { passive: true })
        return () => {
            if (rafId) cancelAnimationFrame(rafId)
            window.removeEventListener("scroll", onScroll)
        }
    }, [isCanvas])

    // Canvas 1: Subtle Hero Golden Sun Motes
    useEffect(() => {
        if (!showDustMotes || isCanvas) return
        const canvas = dustCanvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext("2d")
        if (!ctx) return
        canvas.width = stageSize.w
        canvas.height = stageSize.h

        const motes = Array.from({ length: 40 }, (_, i) => ({
            x: seeded(i * 3) * canvas.width,
            y: seeded(i * 3 + 1) * canvas.height,
            r: seeded(i * 3 + 2) * 1.5 + 0.5,
            vx: (seeded(i * 5) - 0.5) * 0.22,
            vy: -seeded(i * 5 + 1) * 0.28 - 0.05,
            alpha: seeded(i * 5 + 2) * 0.55 + 0.18,
            phase: seeded(i * 7) * Math.PI * 2,
        }))

        let raf = 0
        const draw = (t: number) => {
            const tr = trackRef.current; if (tr) { const br = tr.getBoundingClientRect(); if (br.bottom < -220 || br.top > (window.innerHeight || 900) + 220) { raf = requestAnimationFrame(draw); return /* heroOffscreen */ } }
            ctx.clearRect(0, 0, canvas.width, canvas.height)
            for (const m of motes) {
                m.x += m.vx
                m.y += m.vy
                if (m.y < -10) { m.y = canvas.height + 10; m.x = Math.random() * canvas.width }
                if (m.x < -10) m.x = canvas.width + 10
                if (m.x > canvas.width + 10) m.x = -10
                const tw = 0.55 + 0.45 * Math.sin(t * 0.002 + m.phase)
                ctx.beginPath()
                ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2)
                ctx.fillStyle = `rgba(255, 244, 214, ${(m.alpha * tw).toFixed(3)})`
                ctx.fill()
            }
            raf = requestAnimationFrame(draw)
        }
        raf = requestAnimationFrame(draw)
        return () => cancelAnimationFrame(raf)
    }, [showDustMotes, isCanvas, stageSize.w, stageSize.h])

    // Canvas 2: Chapter I Twinkling Star Map Field (stays inside Chapter I starry sky!)
    useEffect(() => {
        if (isCanvas) return
        const canvas = starCanvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext("2d")
        if (!ctx) return
        canvas.width = stageSize.w
        canvas.height = stageSize.h

        const palette = ["#FFFFFF", "#FFF7D6", "#DCE7FF", "#FFD7A0", "#E9D5FF"]
        const stars = Array.from({ length: 165 }, (_, i) => ({
            x: seeded(i * 11 + 1) * canvas.width,
            y: seeded(i * 11 + 2) * canvas.height,
            r: i < 18 ? seeded(i * 11 + 3) * 1.6 + 1.3 : seeded(i * 11 + 3) * 1.15 + 0.35,
            flare: i < 16,
            speed: 0.0014 + seeded(i * 11 + 4) * 0.0034,
            phase: seeded(i * 11 + 5) * Math.PI * 2,
            color: palette[i % palette.length],
        }))

        let meteor = { x: canvas.width * 0.78, y: canvas.height * 0.14, vx: -6.2, vy: 2.6, life: 0, wait: 150 }
        let raf = 0
        const render = (t: number) => {
            const tr = trackRef.current; if (tr) { const br = tr.getBoundingClientRect(); if (br.bottom < -220 || br.top > (window.innerHeight || 900) + 220) { raf = requestAnimationFrame(render); return /* starOffscreen */ } }
            ctx.clearRect(0, 0, canvas.width, canvas.height)
            for (const s of stars) {
                const tw = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase))
                ctx.globalAlpha = tw
                ctx.fillStyle = s.color
                ctx.beginPath()
                ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
                ctx.fill()

                if (s.flare && tw > 0.55) {
                    const len = s.r * (4.6 + tw * 3.6)
                    ctx.strokeStyle = s.color
                    ctx.lineWidth = 0.8
                    ctx.globalAlpha = tw * 0.72
                    ctx.beginPath()
                    ctx.moveTo(s.x - len, s.y)
                    ctx.lineTo(s.x + len, s.y)
                    ctx.moveTo(s.x, s.y - len)
                    ctx.lineTo(s.x, s.y + len)
                    ctx.stroke()
                }
            }

            if (meteor.wait > 0) {
                meteor.wait -= 1
            } else {
                meteor.x += meteor.vx
                meteor.y += meteor.vy
                meteor.life += 0.036
                const a = Math.sin(Math.min(meteor.life, 1) * Math.PI) * 0.85
                const grad = ctx.createLinearGradient(meteor.x, meteor.y, meteor.x - meteor.vx * 9, meteor.y - meteor.vy * 9)
                grad.addColorStop(0, `rgba(255,250,235,${a.toFixed(2)})`)
                grad.addColorStop(1, "rgba(255,250,235,0)")
                ctx.globalAlpha = 1
                ctx.strokeStyle = grad
                ctx.lineWidth = 1.6
                ctx.beginPath()
                ctx.moveTo(meteor.x, meteor.y)
                ctx.lineTo(meteor.x - meteor.vx * 9, meteor.y - meteor.vy * 9)
                ctx.stroke()
                if (meteor.life >= 1) {
                    meteor = {
                        x: canvas.width * (0.4 + Math.random() * 0.55),
                        y: canvas.height * (0.06 + Math.random() * 0.25),
                        vx: -(5.5 + Math.random() * 3.5),
                        vy: 2.0 + Math.random() * 1.8,
                        life: 0,
                        wait: 160 + Math.round(Math.random() * 200),
                    }
                }
            }
            ctx.globalAlpha = 1
            raf = requestAnimationFrame(render)
        }
        raf = requestAnimationFrame(render)
        return () => cancelAnimationFrame(raf)
    }, [isCanvas, stageSize.w, stageSize.h])

    // =========================================================================
    // CHOREOGRAPHY CURVES
    // =========================================================================
    const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)
    const smoothStep = (t: number) => t * t * (3 - 2 * t)

    // 1. Characters approach right to the "almost-touching" gap (scrollP: 0 -> 0.32)
    const approachP = Math.min(Math.max(scrollP / 0.32, 0), 1)
    const approachEase = easeOut(approachP)
    const heroFrameOpacity = Math.max(0, 1 - scrollP * 4.8)

    // Stop just shy of full overlap so there is a dramatic near-touch spark gap right at (48.5%, 36%)!
    const leftInwardX = approachEase * stageSize.w * (isCompact ? 0.065 : 0.115)
    const rightInwardX = -approachEase * stageSize.w * (isCompact ? 0.065 : 0.10)

    // 2. Skateboard Morph: Old Checkered (Hero 0%) -> Upright Black Deck close under Adam's sneakers (scrollP: 0.06 -> 0.24)
    const skateMorphP = smoothStep(Math.min(Math.max((scrollP - 0.05) / 0.19, 0), 1))
    const oldSkateOpacity = 1 - skateMorphP
    const uprightSkateOpacity = skateMorphP

    // 3. Organic Paper-Burn Light Ignition & Expansion (starts RIGHT as fingers almost touch at scrollP = 0.26!)
    // Exact center of near-touch fingertip gap:
    const burnCx = stageSize.w * 0.482
    const burnCy = stageSize.h * 0.305
    const maxBurnR = Math.hypot(stageSize.w * 0.72, stageSize.h * 0.82)

    // Ignition bright white-hot spark in the fingertip gap (0.24 -> 0.40)
    const igniteIn = Math.min(Math.max((scrollP - 0.24) / 0.08, 0), 1)
    const igniteOut = Math.max(0, 1 - Math.max(0, (scrollP - 0.36) / 0.14))
    const igniteFlash = igniteIn * igniteOut

    // Paper-burn hole expansion (0.28 -> 0.84)
    const burnP = Math.min(Math.max((scrollP - 0.28) / 0.56, 0), 1)
    const burnRadius = smoothStep(burnP) * maxBurnR
    const burnActive = burnP > 0.005 && burnP < 0.995
    // Displacement intensity scales with hole size so small ignition looks organic & large burn has rich torn paper fibers
    const turbScale = Math.min(135, 36 + burnP * 115)

    // 4. Chalk-White Engraving Contours on outgoing Hero characters (preserved as requested!)
    const contourIn = Math.min(Math.max((scrollP - 0.48) / 0.18, 0), 1)
    const contourOut = Math.max(0, 1 - Math.max(0, (scrollP - 0.78) / 0.16))
    const contourOpacity = contourIn * contourOut
    const heroPaintedOpacity = Math.max(0, 1 - Math.max(0, (scrollP - 0.68) / 0.18))

    // 5. Chapter I (+10% Sidekick Scholar) Zoom-Settle + Editorial Reveal
    const settleP = Math.min(Math.max((scrollP - 0.36) / 0.52, 0), 1)
    const scholarScale = 1.52 - easeOut(settleP) * 0.52
    const scholarX = (1 - easeOut(settleP)) * (isCompact ? -40 : -200)
    const scholarY = (1 - easeOut(settleP)) * 34
    const sidekickTitleOpacity = Math.min(Math.max((scrollP - 0.62) / 0.20, 0), 1)
    const sidekickBodyOpacity = Math.min(Math.max((scrollP - 0.76) / 0.18, 0), 1)
    const pulseSpread = Math.min(Math.max((scrollP - 0.76) / 0.20, 0), 1)

    const frameW = isCompact ? 276 : 340
    const frameH = isCompact ? 378 : 464
    const firstChar = sidekickLead ? sidekickLead.charAt(0) : "S"
    const restText = sidekickLead ? sidekickLead.slice(1) : ""

    const lastMouseTs = useRef(0)
    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!animateOn) return
        const now = performance.now()
        if (now - lastMouseTs.current < 65) return
        lastMouseTs.current = now
        const r = e.currentTarget.getBoundingClientRect()
        setMouse({
            x: (e.clientX - r.left) / r.width - 0.5,
            y: (e.clientY - r.top) / r.height - 0.5,
        })
    }

    return (
        <div
            ref={trackRef}
            style={{
                position: "relative",
                width: "100%",
                height: "100%",
                backgroundColor: "#04070E",
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                ...props.style,
            }}
        >
            <style>{ORBIT_CSS}</style>
            {/* Pre-baked GPU Paper-Burn Textures replace CPU feTurbulence for locked 60fps! */}

            {/* STICKY 100VH CINEMA STAGE */}
            <div
                ref={stageRef}
                onMouseMove={handleMouseMove}
                style={{
                    position: isCanvas ? "relative" : "sticky",
                    top: 0,
                    width: "100%",
                    height: isCanvas ? 920 : "100vh",
                    minHeight: 720,
                    overflow: "hidden",
                    backgroundColor: "#000000",
                }}
            >
                {/* ========================================================= */}
                {/* LAYER A: HERO RENAISSANCE WORLD                           */}
                {/* ========================================================= */}
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        zIndex: 1,
                        opacity: heroPaintedOpacity,
                        pointerEvents: burnP > 0.55 ? "none" : "auto",
                    }}
                >
                    {/* Tuscan Landscape Backdrop */}
                    <motion.div
                        animate={{
                            scale: introStage === "curtain" ? 1.18 : 1.02 + approachEase * 0.07,
                            x: animateOn ? mouse.x * -16 : 0,
                            y: animateOn ? mouse.y * -10 : 0,
                        }}
                        transition={{
                            scale: { duration: 1.25, ease: [0.22, 1, 0.36, 1] },
                            x: { type: "spring", stiffness: 55, damping: 22 },
                            y: { type: "spring", stiffness: 55, damping: 22 },
                        }}
                        style={{ position: "absolute", inset: "-5%" }}
                    >
                        <img
                            src={backdropImage}
                            alt=""
                            data-img-tag={imageTagBackdrop}
                            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: "contrast(1.04) saturate(1.05)" }}
                        />
                        <div
                            style={{
                                position: "absolute",
                                inset: 0,
                                background: "radial-gradient(circle at 50% 42%, rgba(25,22,12,0.12) 0%, rgba(12,13,8,0.22) 55%, rgba(0,0,0,0.52) 100%)",
                            }}
                        />
                    </motion.div>

                    {/* +20% ENLARGED LEFT HERO CHARACTER */}
                    <motion.div
                        animate={{
                            x: (animateOn ? mouse.x * 22 : 0) + leftInwardX,
                            y: (animateOn ? mouse.y * 12 : 0) - approachEase * 14,
                            scale: introStage === "curtain" ? 1.12 : 1 + approachEase * 0.05,
                        }}
                        transition={{
                            scale: { duration: 1.15, ease: [0.22, 1, 0.36, 1] },
                            x: { type: "spring", stiffness: 90, damping: 24 },
                            y: { type: "spring", stiffness: 90, damping: 24 },
                        }}
                        style={{
                            position: "absolute",
                            left: isCompact ? "-6%" : "-3.5%",
                            top: isCompact ? "12%" : "17%",
                            width: isCompact ? "57%" : "47%",
                            maxWidth: 655,
                            pointerEvents: "none",
                            zIndex: 2,
                        }}
                    >
                        <motion.img
                            src={leftCharacterImage}
                            alt="Classical Adam holding neon pink coffee cup"
                            data-img-tag={imageTagCharLeft}
                            animate={animateOn ? { y: [0, -12, 4, 0], rotate: [-0.8, 0.9, -0.4, -0.8] } : undefined}
                            transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
                            style={{ width: "100%", height: "auto", display: "block", filter: "drop-shadow(0 26px 38px rgba(20,16,8,0.48))" }}
                        />
                    </motion.div>

                    {/* +20% ENLARGED RIGHT HERO CHARACTER */}
                    <motion.div
                        animate={{
                            x: (animateOn ? mouse.x * -26 : 0) + rightInwardX,
                            y: (animateOn ? mouse.y * -14 : 0) + approachEase * 12,
                            scale: introStage === "curtain" ? 1.12 : 1 + approachEase * 0.05,
                        }}
                        transition={{
                            scale: { duration: 1.15, ease: [0.22, 1, 0.36, 1] },
                            x: { type: "spring", stiffness: 90, damping: 24 },
                            y: { type: "spring", stiffness: 90, damping: 24 },
                        }}
                        style={{
                            position: "absolute",
                            right: isCompact ? "-6%" : "-3%",
                            top: isCompact ? "9%" : "10%",
                            width: isCompact ? "55%" : "43.5%",
                            maxWidth: 605,
                            pointerEvents: "none",
                            zIndex: 2,
                        }}
                    >
                        <motion.img
                            src={rightCharacterImage}
                            alt="Classical sage holding neon pink shopping bag"
                            data-img-tag={imageTagCharRight}
                            animate={animateOn ? { y: [0, 11, -7, 0], rotate: [0.9, -0.8, 0.4, 0.9] } : undefined}
                            transition={{ duration: 5.6, repeat: Infinity, ease: "easeInOut" }}
                            style={{ width: "100%", height: "auto", display: "block", filter: "drop-shadow(0 26px 40px rgba(20,16,8,0.5))" }}
                        />
                    </motion.div>

                    {/* SKATEBOARD STATE 1: ORIGINAL CHECKERED DECK AT ORIGINAL POSITION (Hero 0% -> fades out as characters approach) */}
                    {oldSkateOpacity > 0.01 && (
                        <motion.div
                            animate={{
                                x: (animateOn ? mouse.x * 40 : 0) - skateMorphP * 90,
                                y: (animateOn ? mouse.y * 22 : 0) - skateMorphP * 38,
                                scale: 1 - skateMorphP * 0.08,
                                rotate: skateMorphP * 14,
                            }}
                            transition={{ type: "spring", stiffness: 80, damping: 22 }}
                            style={{
                                position: "absolute",
                                left: isCompact ? "31%" : "44%",
                                bottom: isCompact ? "10%" : "12%",
                                width: isCompact ? "38%" : "18%",
                                maxWidth: 250,
                                opacity: oldSkateOpacity,
                                pointerEvents: "none",
                                zIndex: 3,
                            }}
                        >
                            <motion.img
                                src={skateboardInitialImage}
                                alt="Checkered pink and cream skateboard"
                                data-img-tag={imageTagSkateInitial}
                                animate={animateOn ? { y: [0, -16, 6, 0], rotate: [-3.2, 2.8, -1.5, -3.2] } : undefined}
                                transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
                                style={{ width: "100%", height: "auto", display: "block", filter: "drop-shadow(0 20px 26px rgba(15,12,6,0.52))" }}
                            />
                        </motion.div>
                    )}

                    {/* SKATEBOARD STATE 2: UPRIGHT BLACK-GRIPTAPE DECK CLOSER UNDER ADAM'S SNEAKERS (morphs in when scrolling!) */}
                    {uprightSkateOpacity > 0.01 && (
                        <motion.div
                            animate={{
                                x: (animateOn ? mouse.x * 36 : 0) + approachEase * 24,
                                y: (animateOn ? mouse.y * 18 : 0) - approachEase * 12,
                                scale: 0.92 + uprightSkateOpacity * 0.08,
                            }}
                            transition={{ type: "spring", stiffness: 80, damping: 22 }}
                            style={{
                                position: "absolute",
                                left: isCompact ? "18%" : "25%",
                                bottom: isCompact ? "13%" : "14.5%",
                                width: isCompact ? "48%" : "25%",
                                maxWidth: 325,
                                opacity: uprightSkateOpacity,
                                pointerEvents: "none",
                                zIndex: 3,
                            }}
                        >
                            <motion.img
                                src={skateboardUprightImage}
                                alt="Upright black skateboard with upward kicktails and neon-pink wheels"
                                data-img-tag={imageTagSkateUpright}
                                animate={animateOn ? { y: [0, -10, 4, 0], rotate: [-1.8, 1.6, -0.8, -1.8] } : undefined}
                                transition={{ duration: 5.0, repeat: Infinity, ease: "easeInOut" }}
                                style={{ width: "100%", height: "auto", display: "block", filter: "drop-shadow(0 22px 28px rgba(15,12,6,0.55))" }}
                            />
                        </motion.div>
                    )}

                    {/* Foreground Blossoms & Cypress Framing */}
                    {foregroundBlossomsImage && (
                        <motion.div
                            animate={{
                                scale: 1.03 + approachEase * 0.14,
                                x: animateOn ? mouse.x * 54 : 0,
                                y: (animateOn ? mouse.y * 28 : 0) - approachEase * 44,
                            }}
                            transition={{ type: "spring", stiffness: 75, damping: 22 }}
                            style={{ position: "absolute", inset: "-2%", pointerEvents: "none", zIndex: 4 }}
                        >
                            <img
                                src={foregroundBlossomsImage}
                                alt=""
                                data-img-tag={imageTagBlossoms}
                                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 100%", display: "block", filter: "blur(0.4px)" }}
                            />
                        </motion.div>
                    )}

                    {/* Rotating Da Vinci Hairlines */}
                    <svg viewBox="0 0 1440 960" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.28, pointerEvents: "none", zIndex: 5 }}>
                        <line x1="0" y1="50" x2="1440" y2="50" stroke="#F7F7EE" strokeWidth="0.7" />
                        <line x1="288" y1="0" x2="288" y2="960" stroke="#F7F7EE" strokeWidth="0.6" strokeDasharray="3 5" />
                        <g transform={`rotate(${(scrollP * 55).toFixed(2)} 720 420)`}>
                            <circle cx="720" cy="420" r="340" fill="none" stroke="#F7F7EE" strokeWidth="0.7" />
                            <circle cx="720" cy="420" r="240" fill="none" stroke="#FFD88A" strokeWidth="0.55" strokeDasharray="4 8" />
                        </g>
                    </svg>

                    {showDustMotes && !isCanvas && (
                        <canvas ref={dustCanvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 5 }} />
                    )}

                    {/* Central Da Vinci Wireframe Index Box */}
                    <div
                        style={{
                            position: "absolute",
                            inset: 0,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            paddingTop: isCompact ? 110 : 0,
                            opacity: heroFrameOpacity,
                            transform: `translate3d(${animateOn ? mouse.x * 10 : 0}px, ${(animateOn ? mouse.y * 8 : 0) - scrollP * 110}px, 0) scale(${1 - scrollP * 0.12})`,
                            zIndex: 6,
                            pointerEvents: heroFrameOpacity < 0.25 ? "none" : "auto",
                        }}
                    >
                        <div
                            style={{
                                position: "relative",
                                width: frameW,
                                height: frameH,
                                padding: isCompact ? "18px 18px 16px" : "24px 22px 20px",
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "space-between",
                                backgroundColor: "rgba(18, 19, 12, 0.44)",
                                }}
                        >
                            <svg width={frameW} height={frameH} viewBox={`0 0 ${frameW} ${frameH}`} fill="none" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
                                <rect x="0.5" y="0.5" width={frameW - 1} height={frameH - 1} stroke="#F7F7EE" strokeOpacity="0.74" strokeWidth="1" />
                                <line x1="0" y1="0" x2={frameW} y2={frameH} stroke="#F7F7EE" strokeOpacity="0.2" strokeWidth="0.7" />
                                <line x1={frameW} y1="0" x2="0" y2={frameH} stroke="#F7F7EE" strokeOpacity="0.2" strokeWidth="0.7" />
                                <line x1="0" y1={isCompact ? 118 : 146} x2={frameW} y2={isCompact ? 118 : 146} stroke="#F7F7EE" strokeOpacity="0.3" strokeWidth="0.7" />
                            </svg>

                            <div style={{ position: "relative", zIndex: 2 }}>
                                <div style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: isCompact ? 32 : 42, lineHeight: 0.9, letterSpacing: "-0.025em", color: "#F7F7EE" }}>
                                    The Ren<em style={{ fontStyle: "italic" }}>ai</em>ssance<br />Edition
                                </div>
                                <p style={{ marginTop: 10, marginBottom: 0, fontSize: isCompact ? 11 : 12, lineHeight: 1.35, fontWeight: 600, color: "rgba(247, 247, 238, 0.84)" }}>
                                    {subtitle}
                                </p>
                            </div>

                            <nav aria-label="Editions chapters" style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", gap: isCompact ? 3 : 5 }}>
                                {CHAPTERS.map((ch) => (
                                    <a
                                        key={ch.id}
                                        href={`#${ch.id}`}
                                        style={{
                                            display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 8,
                                            textDecoration: "none", color: "#F7F7EE", fontSize: isCompact ? 12 : 13, fontWeight: 700, lineHeight: 1.15,
                                        }}
                                    >
                                        <span>{ch.label}</span>
                                        <span style={{ flex: 1, borderBottom: "1px dotted rgba(247, 247, 238, 0.3)", transform: "translateY(-3px)" }} />
                                        <span style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: isCompact ? 12 : 13, fontWeight: 400, opacity: 0.9, minWidth: 24, textAlign: "right" }}>
                                            {ch.roman}
                                        </span>
                                    </a>
                                ))}
                            </nav>
                        </div>
                    </div>

                    <div
                        style={{
                            position: "absolute", bottom: 24, left: "50%", transform: "translateX(-50%)",
                            fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase",
                            color: "#F7F7EE", opacity: heroFrameOpacity * 0.9, pointerEvents: "none", whiteSpace: "nowrap", zIndex: 7,
                        }}
                    >
                        Scroll to ignite paper burn &amp; enter Chapter I ↓
                    </div>

                    {!isCanvas && enableIntroCurtain && heroFrameOpacity > 0.3 && (
                        <button
                            type="button"
                            onClick={() => setIntroKey((k) => k + 1)}
                            style={{
                                position: "absolute", right: 20, bottom: 20, zIndex: 8,
                                background: "rgba(18,19,12,0.58)", color: "#F7F7EE",
                                border: "1px solid rgba(247,247,238,0.32)", borderRadius: 9999,
                                padding: "6px 12px", fontSize: 11, fontWeight: 700, cursor: "pointer",
                            }}
                        >
                            Replay Intro ↻
                        </button>
                    )}
                </div>

                {/* ======================================================================== */}
                {/* LAYER B: CHAPTER I (#sidekick) REVEALED THROUGH GPU PAPER-BURN MASK      */}
                {/* ======================================================================== */}
                <div
                    id="sidekick"
                    style={{
                        position: "absolute",
                        inset: 0,
                        zIndex: 10,
                        backgroundColor: "#04070E",
                        color: "#F7F7EE",
                        ...(burnP >= 0.99
                            ? { maskImage: "none", WebkitMaskImage: "none" }
                            : {
                                  maskImage: "url('./paper-burn-mask.png')",
                                  WebkitMaskImage: "url('./paper-burn-mask.png')",
                                  maskRepeat: "no-repeat",
                                  WebkitMaskRepeat: "no-repeat",
                                  maskPosition: `${(burnCx - (burnRadius / 0.34) * 0.5).toFixed(1)}px ${(burnCy - (burnRadius / 0.34) * 0.5).toFixed(1)}px`,
                                  WebkitMaskPosition: `${(burnCx - (burnRadius / 0.34) * 0.5).toFixed(1)}px ${(burnCy - (burnRadius / 0.34) * 0.5).toFixed(1)}px`,
                                  maskSize: `${Math.max(1, burnRadius / 0.34).toFixed(1)}px ${Math.max(1, burnRadius / 0.34).toFixed(1)}px`,
                                  WebkitMaskSize: `${Math.max(1, burnRadius / 0.34).toFixed(1)}px ${Math.max(1, burnRadius / 0.34).toFixed(1)}px`,
                              }),
                        opacity: burnP <= 0.005 ? 0 : 1,
                        pointerEvents: burnP < 0.55 ? "none" : "auto",
                    }}
                >
                    {/* Celestial Star Map Background + Twinkling Stars [FX-STARMAP-TWINKLE] */}
                    <div
                        data-fx-tag={effectTagStarMap}
                        style={{
                            position: "absolute",
                            inset: 0,
                            background:
                                "radial-gradient(circle at 70% 54%, rgba(109, 40, 217, 0.28) 0%, rgba(18, 16, 40, 0.46) 32%, rgba(5, 9, 18, 0.96) 70%, #03050A 100%)",
                            zIndex: 1,
                        }}
                    >
                        {!isCanvas && (
                            <canvas ref={starCanvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} />
                        )}

                        <motion.svg
                            viewBox="0 0 1440 900"
                            preserveAspectRatio="xMidYMid slice"
                            animate={animateOn ? { rotate: [0, 360] } : undefined}
                            transition={{ duration: 240, repeat: Infinity, ease: "linear" }}
                            style={{ position: "absolute", inset: "-8%", width: "116%", height: "116%", opacity: 0.78, pointerEvents: "none" }}
                        >
                            <g stroke="#FFD88A" strokeOpacity="0.22" fill="none" strokeWidth="0.75">
                                <circle cx="720" cy="450" r="240" strokeDasharray="3 7" />
                                <circle cx="720" cy="450" r="390" />
                                <circle cx="720" cy="450" r="560" strokeDasharray="6 12" />
                                <ellipse cx="720" cy="450" rx="640" ry="250" transform="rotate(-18 720 450)" strokeOpacity="0.18" />
                                <line x1="720" y1="0" x2="720" y2="900" strokeOpacity="0.14" />
                                <line x1="0" y1="450" x2="1440" y2="450" strokeOpacity="0.14" />
                            </g>
                            <g stroke="#FFE5A0" strokeOpacity="0.45" strokeWidth="0.9" fill="#FFF7D6">
                                <polyline points="190,170 250,215 315,185 370,235 435,195" fill="none" />
                                <circle cx="190" cy="170" r="2.6" /><circle cx="250" cy="215" r="2.2" /><circle cx="315" cy="185" r="3.0" />
                                <circle cx="370" cy="235" r="2.0" /><circle cx="435" cy="195" r="2.4" />
                            </g>
                            <g stroke="#C4D8FF" strokeOpacity="0.42" strokeWidth="0.9" fill="#FFFFFF">
                                <polyline points="980,150 1055,215 1130,175 1105,270 1030,285 980,150" fill="none" />
                                <polyline points="1030,285 1068,280 1105,270" fill="none" stroke="#FFD88A" strokeOpacity="0.7" />
                                <polyline points="1030,285 1015,380" fill="none" /><polyline points="1105,270 1140,365" fill="none" />
                                <circle cx="980" cy="150" r="3.1" fill="#FFD580" /><circle cx="1055" cy="215" r="2.2" />
                                <circle cx="1130" cy="175" r="2.8" /><circle cx="1030" cy="285" r="2.4" />
                                <circle cx="1068" cy="280" r="2.4" /><circle cx="1105" cy="270" r="2.4" />
                                <circle cx="1015" cy="380" r="2.6" /><circle cx="1140" cy="365" r="3.0" />
                            </g>
                            <g stroke="#E9D5FF" strokeOpacity="0.36" strokeWidth="0.85" fill="#FFF7D6">
                                <polyline points="210,490 295,535 375,585" fill="none" />
                                <polyline points="260,615 295,535 345,470" fill="none" />
                                <circle cx="210" cy="490" r="2.4" /><circle cx="295" cy="535" r="3.2" /><circle cx="375" cy="585" r="2.0" />
                                <circle cx="260" cy="615" r="2.3" /><circle cx="345" cy="470" r="2.5" />
                            </g>
                        </motion.svg>
                    </div>

                    {/* +10% ENLARGED SIDEKICK SCHOLAR WITH ZOOM-SETTLE */}
                    <div
                        data-fx-tag={effectTagScholarZoom}
                        style={{
                            position: "absolute",
                            right: isCompact ? "-14%" : "0.5%",
                            bottom: isCompact ? "14%" : "0%",
                            width: isCompact ? 375 : 600,
                            height: isCompact ? 375 : 600,
                            pointerEvents: "none",
                        }}
                    >
                        <svg viewBox="0 0 600 600" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 2, opacity: 0.4 }}>
                            <ellipse cx="300" cy="300" rx="272" ry="108" fill="none" stroke="#FFD88A" strokeWidth="1" strokeDasharray="5 9" transform="rotate(-18 300 300)" />
                            <circle cx="300" cy="300" r="240" fill="none" stroke="#F7F7EE" strokeOpacity="0.22" strokeWidth="0.7" />
                        </svg>

                        {scholarCutoutImage && (
                            <motion.div
                                animate={{
                                    scale: scholarScale,
                                    y: scholarY + (animateOn ? mouse.y * -8 : 0),
                                    x: scholarX + (animateOn ? mouse.x * 18 : 0),
                                }}
                                transition={{ type: "spring", stiffness: 85, damping: 24 }}
                                style={{
                                    position: "absolute",
                                    left: "4%",
                                    right: "2%",
                                    bottom: 0,
                                    transformOrigin: "62% 58%",
                                    zIndex: 3,
                                }}
                            >
                                <motion.img
                                    src={scholarCutoutImage}
                                    alt="Masked Renaissance scholar holding laptop and brass armillary sphere"
                                    data-img-tag={imageTagScholar}
                                    animate={animateOn ? { y: [0, -10, 0] } : undefined}
                                    transition={{ duration: 6.0, repeat: Infinity, ease: "easeInOut" }}
                                    style={{ width: "100%", height: "auto", display: "block", filter: "drop-shadow(0 30px 52px rgba(0,0,0,0.78))" }}
                                />
                            </motion.div>
                        )}

                        {animateOn && (
                            <>
                                <div
                                    style={{
                                        position: "absolute", top: 0, left: 0, width: 12, height: 12, borderRadius: "50%",
                                        background: "radial-gradient(circle, #FFF7D6 0%, #FFB84D 55%, rgba(255,140,0,0) 100%)",
                                        boxShadow: "0 0 18px 5px rgba(255, 195, 85, 0.85)",
                                        offsetPath: "path('M 40 370 A 272 108 -18 1 0 560 230 A 272 108 -18 1 0 40 370')",
                                        animation: "sidekickOrbit3D 9s linear infinite",
                                    }}
                                />
                                <div
                                    style={{
                                        position: "absolute", top: 0, left: 0, width: 9, height: 9, borderRadius: "50%",
                                        background: "radial-gradient(circle, #FFFFFF 0%, #C084FC 60%, rgba(109,40,217,0) 100%)",
                                        boxShadow: "0 0 16px 4px rgba(192, 132, 252, 0.85)",
                                        offsetPath: "path('M 40 370 A 272 108 -18 1 0 560 230 A 272 108 -18 1 0 40 370')",
                                        animation: "sidekickOrbit3D 9s linear -4.5s infinite",
                                    }}
                                />
                            </>
                        )}
                    </div>

                    {/* Sidekick Headline + Drop-Cap + 5 Pulse Cards */}
                    <div
                        style={{
                            position: "relative",
                            zIndex: 6,
                            padding: isCompact ? "62px 20px 84px 20px" : "68px 48px 92px 268px",
                            maxWidth: 1320,
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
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
                                    opacity: sidekickTitleOpacity,
                                    transform: `translateY(${((1 - sidekickTitleOpacity) * 44).toFixed(1)}px)`,
                                }}
                            >
                                Sidekick
                            </h2>
                            <div style={{ opacity: sidekickBodyOpacity, transform: `translateY(${((1 - sidekickBodyOpacity) * 20).toFixed(1)}px)` }}>
                                <p
                                    style={{
                                        marginTop: isCompact ? 20 : 30,
                                        marginBottom: 22,
                                        maxWidth: 600,
                                        fontFamily: "'Instrument Serif', Georgia, serif",
                                        fontSize: isCompact ? 25 : "clamp(28px, 2.2vw + 14px, 44px)",
                                        lineHeight: 1.02,
                                        letterSpacing: "-0.03em",
                                        color: "#F7F7EE",
                                    }}
                                >
                                    <span
                                        style={{
                                            fontFamily: "'Imperial Script', Georgia, serif",
                                            fontSize: isCompact ? 58 : "clamp(78px, 2.5vw + 54px, 98px)",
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
                                        display: "inline-flex", alignItems: "center", gap: 8, height: 34, padding: "0 16px",
                                        borderRadius: 9999, border: "1px solid rgba(247, 247, 238, 0.35)",
                                        backgroundColor: "rgba(247, 247, 238, 0.08)", color: "#F7F7EE",
                                        fontSize: 12, fontWeight: 700, textDecoration: "none",
                                    }}
                                >
                                    <span>▶</span>
                                    <span>Play video</span>
                                </a>
                            </div>
                        </div>

                        <div
                            style={{
                                display: "flex",
                                flexWrap: "nowrap",
                                overflowX: isCompact ? "auto" : "visible",
                                alignItems: "flex-end",
                                gap: isCompact ? 10 : 0,
                                paddingBottom: 6,
                                opacity: sidekickBodyOpacity,
                            }}
                        >
                            {PULSE_CARDS.map((card, i) => {
                                const isHov = hoveredCard === i
                                const sp = 0.25 + pulseSpread * 0.75
                                const rot = isCompact ? 0 : card.baseRot * sp
                                const tx = isCompact ? 0 : card.baseX * sp
                                const ty = isCompact ? 0 : card.baseY * sp
                                return (
                                    <motion.div
                                        key={card.title}
                                        onMouseEnter={() => setHoveredCard(i)}
                                        onMouseLeave={() => setHoveredCard(null)}
                                        animate={{ x: tx, y: isHov ? ty - 18 : ty, rotate: isHov ? 0 : rot, scale: isHov ? 1.06 : 1 }}
                                        transition={{ type: "spring", stiffness: 260, damping: 22 }}
                                        style={{
                                            flex: isCompact ? "0 0 172px" : "0 0 162px",
                                            marginLeft: !isCompact && i > 0 ? -24 : 0,
                                            padding: "13px 14px",
                                            backgroundColor: "#FFFFFF",
                                            color: "#292919",
                                            border: "1px solid #DCDCD0",
                                            boxShadow: isHov ? "0 26px 46px rgba(0,0,0,0.58)" : "0 16px 32px rgba(0,0,0,0.44)",
                                            zIndex: isHov ? 12 : 6 + (i === 2 ? 2 : i === 1 || i === 3 ? 1 : 0),
                                            cursor: "pointer",
                                        }}
                                    >
                                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                                            <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.06em", color: "#909083" }}>{card.tag}</span>
                                            <span style={{ width: 7, height: 7, borderRadius: "50%", backgroundColor: card.dot }} />
                                        </div>
                                        <div style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.15, marginBottom: 8 }}>{card.title}</div>
                                        <svg viewBox="0 0 64 24" style={{ width: "100%", height: 22, marginBottom: 6 }}>
                                            <path d={card.spark} fill="none" stroke={card.dot} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                        <div style={{ fontSize: 11, fontWeight: 700, color: "#5C5C4E" }}>{card.metric}</div>
                                    </motion.div>
                                )
                            })}
                        </div>
                    </div>
                </div>

                {/* ======================================================================== */}
                {/* LAYER C1: NATURAL CHALK-WHITE ENGRAVING CONTOURS [FX-CHALK-CONTOUR]      */}
                {/* ======================================================================== */}
                {contourOpacity > 0.01 && (
                    <div
                        data-fx-tag={effectTagChalkContour}
                        style={{
                            position: "absolute",
                            inset: 0,
                            zIndex: 14,
                            pointerEvents: "none",
                            opacity: contourOpacity,
                            mixBlendMode: "screen",
                        }}
                    >
                        {leftContourImage && (
                            <img
                                src={leftContourImage}
                                alt=""
                                style={{
                                    position: "absolute",
                                    left: isCompact ? "-14%" : "-10%",
                                    top: isCompact ? "10%" : "14%",
                                    width: isCompact ? "57%" : "47%",
                                    maxWidth: 655,
                                    transform: `translate3d(${(leftInwardX * 0.45 - burnP * 90).toFixed(1)}px, 0, 0) scale(${(1.06 + burnP * 0.14).toFixed(3)})`,
                                    filter: "drop-shadow(0 0 6px rgba(255,255,255,0.4))",
                                    opacity: 0.37,
                                }}
                            />
                        )}
                        {rightContourImage && (
                            <img
                                src={rightContourImage}
                                alt=""
                                style={{
                                    position: "absolute",
                                    right: isCompact ? "-14%" : "-10%",
                                    top: isCompact ? "8%" : "10%",
                                    width: isCompact ? "55%" : "43.5%",
                                    maxWidth: 605,
                                    transform: `translate3d(${(rightInwardX * 0.45 + burnP * 95).toFixed(1)}px, 0, 0) scale(${(1.06 + burnP * 0.14).toFixed(3)})`,
                                    filter: "drop-shadow(0 0 6px rgba(255,255,255,0.4))",
                                    opacity: 0.37,
                                }}
                            />
                        )}
                    </div>
                )}

                {/* ======================================================================== */}
                {/* LAYER C2: PURE ORGANIC PAPER-BURN LIGHT DISSOLVE [FX-PAPER-BURN-DISSOLVE] */}
                {/* ZERO circular dots, ZERO 4-point stars — authentic burning parchment!    */}
                {/* ======================================================================== */}
                {(burnActive || igniteFlash > 0.01) && (
                    <div
                        data-fx-tag={effectTagPaperBurn}
                        style={{
                            position: "absolute",
                            inset: 0,
                            pointerEvents: "none",
                            zIndex: 16,
                            overflow: "hidden",
                        }}
                    >
                        {/* 1. Near-touch fingertip gap pure-white ignition flash (100% GPU radial gradient) */}
                        {igniteFlash > 0.01 && (
                            <div
                                style={{
                                    position: "absolute",
                                    left: burnCx,
                                    top: burnCy,
                                    width: 280,
                                    height: 280,
                                    borderRadius: "50%",
                                    background:
                                        "radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,255,255,0.94) 36%, rgba(226,232,240,0.55) 64%, rgba(255,255,255,0) 100%)",
                                    opacity: igniteFlash,
                                    transform: `translate3d(-50%, -50%, 0) scale(${(0.32 + igniteFlash * 0.72).toFixed(3)})`,
                                }}
                            />
                        )}

                        {/* 2. Pre-baked GPU Pure-White Luminous Burning Fiber Edge (1:1 matched to paper-burn-mask.png) */}
                        {burnActive && (
                            <img
                                src="./paper-burn-glow.png"
                                alt=""
                                aria-hidden="true"
                                decoding="async"
                                style={{
                                    position: "absolute",
                                    left: burnCx,
                                    top: burnCy,
                                    width: 1024,
                                    height: 1024,
                                    maxWidth: "none",
                                    display: "block",
                                    mixBlendMode: "screen",
                                    transform: `translate3d(-50%, -50%, 0) scale(${(Math.max(4, burnRadius / 0.34) / 1024).toFixed(4)})`,
                                }}
                            />
                        )}
                    </div>
                )}

                {/* ======================================================================== */}
                {/* LAYER D: WEBSITE OPENING INTRO CURTAIN [FX-INTRO-CURTAIN]                */}
                {/* ======================================================================== */}
                <AnimatePresence>
                    {introStage !== "done" && (
                        <motion.div
                            key={introKey}
                            data-fx-tag={effectTagIntro}
                            initial={{ opacity: 1 }}
                            animate={{ opacity: introStage === "reveal" ? 0 : 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                            style={{
                                position: "absolute", inset: 0, zIndex: 40, backgroundColor: "#000000",
                                display: "flex", alignItems: "center", justifyContent: "center",
                                pointerEvents: introStage === "reveal" ? "none" : "auto",
                            }}
                        >
                            {/* Golden Ratio Fibonacci Spiral & Nested Phi Grid converging directly into frame center [FX-INTRO-CURTAIN] */}
                            <svg
                                viewBox="0 0 1440 900"
                                preserveAspectRatio="xMidYMid slice"
                                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
                            >
                                <defs>
                                    <radialGradient id="introPhiCenterGlow" cx="50%" cy="50%" r="50%">
                                        <stop offset="0%" stopColor="#FFF5D6" stopOpacity="0.95" />
                                        <stop offset="40%" stopColor="#FFD88A" stopOpacity="0.35" />
                                        <stop offset="100%" stopColor="#FFD88A" stopOpacity="0" />
                                    </radialGradient>
                                </defs>
                                {/* Subtle nested Golden Ratio Rectangles centered around (720, 450) */}
                                <motion.rect
                                    x="170" y="110" width="1100" height="680"
                                    fill="none" stroke="#FFD88A" strokeOpacity="0.22" strokeWidth="0.9"
                                    initial={{ pathLength: 0 } as any} animate={{ pathLength: 1 } as any}
                                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                                />
                                <motion.line
                                    x1="850" y1="110" x2="850" y2="790"
                                    stroke="#FFD88A" strokeOpacity="0.22" strokeWidth="0.8"
                                    initial={{ pathLength: 0 } as any} animate={{ pathLength: 1 } as any}
                                    transition={{ duration: 0.6, delay: 0.1 }}
                                />
                                <motion.line
                                    x1="170" y1="530" x2="850" y2="530"
                                    stroke="#FFD88A" strokeOpacity="0.22" strokeWidth="0.8"
                                    initial={{ pathLength: 0 } as any} animate={{ pathLength: 1 } as any}
                                    transition={{ duration: 0.55, delay: 0.16 }}
                                />
                                <motion.line
                                    x1="590" y1="110" x2="590" y2="530"
                                    stroke="#FFD88A" strokeOpacity="0.24" strokeWidth="0.8"
                                    initial={{ pathLength: 0 } as any} animate={{ pathLength: 1 } as any}
                                    transition={{ duration: 0.5, delay: 0.22 }}
                                />
                                <motion.line
                                    x1="590" y1="369" x2="850" y2="369"
                                    stroke="#FFD88A" strokeOpacity="0.26" strokeWidth="0.8"
                                    initial={{ pathLength: 0 } as any} animate={{ pathLength: 1 } as any}
                                    transition={{ duration: 0.45, delay: 0.28 }}
                                />
                                <motion.line
                                    x1="751" y1="369" x2="751" y2="530"
                                    stroke="#FFD88A" strokeOpacity="0.28" strokeWidth="0.8"
                                    initial={{ pathLength: 0 } as any} animate={{ pathLength: 1 } as any}
                                    transition={{ duration: 0.4, delay: 0.32 }}
                                />

                                {/* Axis guidelines converging directly into center (720, 450) */}
                                <motion.line
                                    x1="0" y1="450" x2="1440" y2="450"
                                    stroke="#F7F7EE" strokeOpacity="0.16" strokeWidth="0.7"
                                    initial={{ pathLength: 0 } as any} animate={{ pathLength: 1 } as any}
                                    transition={{ duration: 0.65 }}
                                />
                                <motion.line
                                    x1="720" y1="0" x2="720" y2="900"
                                    stroke="#F7F7EE" strokeOpacity="0.16" strokeWidth="0.7"
                                    initial={{ pathLength: 0 } as any} animate={{ pathLength: 1 } as any}
                                    transition={{ duration: 0.65, delay: 0.05 }}
                                />

                                {/* Primary Golden Ratio Spiral (Phi = 1.618) sweeping inward right into exact frame center (720, 450)! */}
                                <motion.path
                                    d="M 170 790 A 680 680 0 0 1 850 110 A 420 420 0 0 1 1270 530 A 260 260 0 0 1 1010 790 A 160 160 0 0 1 850 630 A 99 99 0 0 1 949 531 A 61 61 0 0 1 888 470 Q 800 450 720 450"
                                    fill="none"
                                    stroke="#FFD88A"
                                    strokeOpacity="0.82"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    initial={{ pathLength: 0 } as any}
                                    animate={{ pathLength: 1 } as any}
                                    transition={{ duration: 0.92, ease: [0.22, 1, 0.36, 1] }}
                                />
                                {/* Counter-mirrored Golden Spiral converging from top-right directly into exact frame center (720, 450) */}
                                <motion.path
                                    d="M 1270 110 A 680 680 0 0 1 590 790 A 420 420 0 0 1 170 370 A 260 260 0 0 1 430 110 A 160 160 0 0 1 590 270 A 99 99 0 0 1 491 369 A 61 61 0 0 1 552 430 Q 640 450 720 450"
                                    fill="none"
                                    stroke="#F7F7EE"
                                    strokeOpacity="0.46"
                                    strokeWidth="1.05"
                                    strokeLinecap="round"
                                    initial={{ pathLength: 0 } as any}
                                    animate={{ pathLength: 1 } as any}
                                    transition={{ duration: 0.95, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                                />
                                {/* Luminous focus spark right where both Golden Spirals meet at frame center (720, 450) */}
                                <motion.circle
                                    cx="720"
                                    cy="450"
                                    r="28"
                                    fill="url(#introPhiCenterGlow)"
                                    initial={{ opacity: 0, scale: 0.3 }}
                                    animate={{ opacity: [0, 0.95, 0.45], scale: [0.3, 1.25, 0.9] }}
                                    transition={{ duration: 0.9, delay: 0.48, ease: "easeOut" }}
                                />
                            </svg>
                            <div style={{ position: "relative", width: frameW, height: frameH, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: 28 }}>
                                <svg width={frameW} height={frameH} viewBox={`0 0 ${frameW} ${frameH}`} fill="none" style={{ position: "absolute", inset: 0 }}>
                                    <motion.rect x="0.5" y="0.5" width={frameW - 1} height={frameH - 1} stroke="#F7F7EE" strokeWidth="1.2" initial={{ pathLength: 0 } as any} animate={{ pathLength: 1 } as any} transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }} />
                                    <motion.line x1="0" y1="0" x2={frameW} y2={frameH} stroke="#FFD88A" strokeOpacity="0.4" strokeWidth="0.8" initial={{ pathLength: 0 } as any} animate={{ pathLength: 1 } as any} transition={{ duration: 0.7, delay: 0.1 }} />
                                    <motion.line x1={frameW} y1="0" x2="0" y2={frameH} stroke="#FFD88A" strokeOpacity="0.4" strokeWidth="0.8" initial={{ pathLength: 0 } as any} animate={{ pathLength: 1 } as any} transition={{ duration: 0.7, delay: 0.14 }} />
                                </svg>
                                <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.55, delay: 0.25 }} style={{ position: "relative", zIndex: 2 }}>
                                    <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.18em", color: "#FFD88A", marginBottom: 12 }}>SHOPIFY EDITIONS · WINTER ’26</div>
                                    <div style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 46, lineHeight: 0.92, color: "#F7F7EE" }}>
                                        The Ren<em style={{ fontStyle: "italic" }}>ai</em>ssance<br />Edition
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Top torn edge now owned by rising #F7F7EE Parchment Sheet (JBw0c7vWJ) so paper physically wipes OVER pinned Sidekick */}
        </div>
    )
}

RenaissanceHeroStage.defaultProps = {
    backdropImage: "https://framerusercontent.com/images/gA2o93wwHJsHZrjl7vACMG2KDiI.jpg",
    leftCharacterImage: "https://framerusercontent.com/images/HCvPguYzHMDWhtVRn5T1KQf73Wo.png",
    rightCharacterImage: "https://framerusercontent.com/images/cGT5DcxP6qPW9OGvgDYmPcAPw.png",
    leftContourImage: "https://framerusercontent.com/images/eCVItauzYmgfeFWPK1my1yA7Bvs.png",
    rightContourImage: "https://framerusercontent.com/images/fdEB66f4LBKSbaE7wYGzKvAc1ro.png",
    skateboardInitialImage: "https://framerusercontent.com/images/i8UOp0Rd1vg67GYzIW01bbYrWQ.png",
    skateboardUprightImage: "https://framerusercontent.com/images/GZ1qxnIT17YWHdKVD8Hji36lA.png",
    foregroundBlossomsImage: "https://framerusercontent.com/images/HPfmWBFqWOuZ3JwKp6Yk5p0WVU.png",
    scholarCutoutImage: "https://framerusercontent.com/images/bam8Tb46XcL9LrNmYTi5LpnYKSk.png",
    subtitle: "A new world of commerce. 150+ product updates.",
    sidekickLead: "See how AI quietly handles the complexity behind the scenes so you can focus on craft, storytelling, and bold creative decisions.",
    enableIntroCurtain: true,
    showDustMotes: true,
    enableMotion: true,
    canvasPreview: "live",
    imageTagBackdrop: "[IMG-HERO-BG]",
    imageTagCharLeft: "[IMG-HERO-CHAR-L]",
    imageTagCharRight: "[IMG-HERO-CHAR-R]",
    imageTagSkateInitial: "[IMG-HERO-SKATE-OLD]",
    imageTagSkateUpright: "[IMG-HERO-SKATE]",
    imageTagBlossoms: "[IMG-HERO-FG-BLOSSOMS]",
    imageTagScholar: "[IMG-SIDEKICK-SCHOLAR]",
    effectTagIntro: "[FX-INTRO-CURTAIN]",
    effectTagPaperBurn: "[FX-PAPER-BURN-DISSOLVE]",
    effectTagChalkContour: "[FX-CHALK-CONTOUR]",
    effectTagStarMap: "[FX-STARMAP-TWINKLE]",
    effectTagScholarZoom: "[FX-SCHOLAR-ZOOM-SETTLE]",
}

addPropertyControls(RenaissanceHeroStage, {
    canvasPreview: {
        type: ControlType.Enum,
        title: "Canvas View",
        options: ["live", "hero", "touch-ignite", "paper-burn", "chalk-reveal", "sidekick"],
        optionTitles: [
            "Live Scroll + Intro",
            "Freeze: Hero (Old Skate)",
            "Freeze: Near-Touch Ignite",
            "Freeze: Paper Burn Hole",
            "Freeze: Chalk & Zoom",
            "Freeze: Sidekick (100%)",
        ],
        defaultValue: "live",
    },
    enableIntroCurtain: { type: ControlType.Boolean, title: "Intro Curtain", defaultValue: true },
    backdropImage: { type: ControlType.Image, title: "Backdrop 2D" },
    leftCharacterImage: { type: ControlType.Image, title: "Left Character" },
    rightCharacterImage: { type: ControlType.Image, title: "Right Character" },
    leftContourImage: { type: ControlType.Image, title: "Left Chalk Edge" },
    rightContourImage: { type: ControlType.Image, title: "Right Chalk Edge" },
    skateboardInitialImage: { type: ControlType.Image, title: "Skate (Hero 0%)" },
    skateboardUprightImage: { type: ControlType.Image, title: "Skate (Morph)" },
    foregroundBlossomsImage: { type: ControlType.Image, title: "FG Blossoms" },
    scholarCutoutImage: { type: ControlType.Image, title: "Sidekick Scholar" },
    subtitle: { type: ControlType.String, title: "Hero Subtitle", defaultValue: "A new world of commerce. 150+ product updates." },
    sidekickLead: { type: ControlType.String, title: "Sidekick Quote", displayTextArea: true, defaultValue: "See how AI quietly handles the complexity behind the scenes so you can focus on craft, storytelling, and bold creative decisions." },
    showDustMotes: { type: ControlType.Boolean, title: "Dust Motes", defaultValue: true },
    enableMotion: { type: ControlType.Boolean, title: "2.5D Motion", defaultValue: true },
    imageTagBackdrop: { type: ControlType.String, title: "Tag: Backdrop", defaultValue: "[IMG-HERO-BG]" },
    imageTagCharLeft: { type: ControlType.String, title: "Tag: Char L", defaultValue: "[IMG-HERO-CHAR-L]" },
    imageTagCharRight: { type: ControlType.String, title: "Tag: Char R", defaultValue: "[IMG-HERO-CHAR-R]" },
    imageTagSkateInitial: { type: ControlType.String, title: "Tag: Old Skate", defaultValue: "[IMG-HERO-SKATE-OLD]" },
    imageTagSkateUpright: { type: ControlType.String, title: "Tag: New Skate", defaultValue: "[IMG-HERO-SKATE]" },
    imageTagBlossoms: { type: ControlType.String, title: "Tag: FG Blossoms", defaultValue: "[IMG-HERO-FG-BLOSSOMS]" },
    imageTagScholar: { type: ControlType.String, title: "Tag: Scholar", defaultValue: "[IMG-SIDEKICK-SCHOLAR]" },
    effectTagIntro: { type: ControlType.String, title: "Tag: Intro FX", defaultValue: "[FX-INTRO-CURTAIN]" },
    effectTagPaperBurn: { type: ControlType.String, title: "Tag: Paper Burn", defaultValue: "[FX-PAPER-BURN-DISSOLVE]" },
    effectTagChalkContour: { type: ControlType.String, title: "Tag: Chalk Edge", defaultValue: "[FX-CHALK-CONTOUR]" },
    effectTagStarMap: { type: ControlType.String, title: "Tag: Star Map", defaultValue: "[FX-STARMAP-TWINKLE]" },
    effectTagScholarZoom: { type: ControlType.String, title: "Tag: Zoom FX", defaultValue: "[FX-SCHOLAR-ZOOM-SETTLE]" },
})
