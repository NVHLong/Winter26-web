import * as React from "react"
import { useEffect, useRef } from "react"
import { addPropertyControls, ControlType, RenderTarget } from "../lib/framer-shim"

export interface OrganicTornEdgeProps {
    /** Which side is filled with solid parchment (#F7F7EE): "bottom" (dark above -> light below) or "top" (light above -> dark below) */
    solidSide: "bottom" | "top"
    solidColor?: string
    height?: number | string
    edgeHeight?: number
    seed?: number
    enableMotion?: boolean
    zIndex?: number
    fxTag?: string
    style?: React.CSSProperties
}

function hash1(n: number): number {
    const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123
    return s - Math.floor(s)
}

function valueNoise1D(x: number, seed: number): number {
    const i = Math.floor(x)
    const f = x - i
    const u = f * f * (3 - 2 * f)
    const a = hash1(i + seed * 57.13)
    const b = hash1(i + 1 + seed * 57.13)
    return (a + (b - a) * u) * 2 - 1
}

/**
 * [FX-TORN-PAPER] Scroll-Driven Living Organic Torn-Paper Seam:
 * - Asymmetric multi-octave jagged paper ridges + luminous pure-white rim + ash fiber stippling + tiny white motes
 * - Ripples, undulates & flows smoothly ONLY while scrolling; freezes 100% still when scroll stops!
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight fixed
 */
export default function OrganicTornEdge(props: OrganicTornEdgeProps) {
    const {
        solidSide = "bottom",
        solidColor = "#F7F7EE",
        height = 114,
        edgeHeight,
        seed = 1.7,
        enableMotion = true,
        zIndex = 20,
        fxTag = "[FX-TORN-PAPER]",
        style,
    } = props

    const rawH = typeof edgeHeight === "number" && !Number.isNaN(edgeHeight)
        ? edgeHeight
        : typeof height === "number" && !Number.isNaN(height)
          ? height
          : parseFloat(String(height || "114")) || 114
    const h = Math.max(48, Math.min(240, rawH))
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const isCanvas = RenderTarget.current() === RenderTarget.canvas

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext("2d")
        if (!ctx) return

        const dpr = Math.min(typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1, 2)
        let width = canvas.parentElement?.offsetWidth || (typeof window !== "undefined" ? window.innerWidth : 1200)
        if (width < 100) width = typeof window !== "undefined" ? window.innerWidth : 1200

        const resize = () => {
            const pw = canvas.parentElement?.offsetWidth || 0
            width = Math.max(320, pw > 80 ? pw : typeof window !== "undefined" ? window.innerWidth : 1200)
            canvas.width = Math.round(width * dpr)
            canvas.height = Math.round(h * dpr)
            canvas.style.width = "100%"
            canvas.style.height = h + "px"
        }
        resize()

        // Pre-generate deterministic torn-paper fiber & ash stipples hugging both sides of the contour
        const STIPPLE_COUNT = 420
        const stipples = Array.from({ length: STIPPLE_COUNT }, (_, i) => ({
            u: hash1(i * 1.7 + seed * 19.3),
            side: hash1(i * 3.1 + seed * 7.7) > 0.42 ? 1 : -1, // 1 = dark side, -1 = parchment side
            dist: Math.pow(hash1(i * 5.3 + seed * 11.1), 1.6) * 24 + 1.1,
            size: 0.7 + hash1(i * 7.9 + seed * 3.7) * 1.65,
            alpha: 0.1 + hash1(i * 11.3 + seed * 5.9) * 0.3,
            driftPhase: hash1(i * 13.7 + seed * 2.3) * Math.PI * 2,
        }))

        // Pre-generate 76 crisp tiny pure-white light motes tightly hugging the torn paper seam
        const MOTE_COUNT = 76
        const motes = Array.from({ length: MOTE_COUNT }, (_, i) => ({
            u: hash1(i * 2.9 + seed * 41.7),
            scrollSpeedX: (hash1(i * 4.7 + seed * 13.1) - 0.38) * 0.022,
            baseOff: (hash1(i * 6.3 + seed * 29.3) - 0.14) * 30,
            floatAmp: 3.0 + hash1(i * 8.1 + seed * 17.9) * 8.5,
            floatFreq: 0.75 + hash1(i * 9.7 + seed * 23.1) * 1.25,
            r: 0.85 + Math.pow(hash1(i * 12.1 + seed * 31.3), 1.7) * 1.75,
            twinklePhase: hash1(i * 15.3 + seed * 11.9) * Math.PI * 2,
            twinkleFreq: 1.5 + hash1(i * 17.7 + seed * 7.1) * 2.4,
            bright: hash1(i * 21.1 + seed * 5.3) > 0.66,
        }))

        const midY = solidSide === "bottom" ? h * 0.56 : h * 0.44
        const darkDir = solidSide === "bottom" ? -1 : 1

        // Scroll-driven organic multi-octave torn paper contour y(x, phase)
        // Notice: When phase stops changing (user stops scrolling), y(x, phase) is 100% STATIC!
        const getTearY = (x: number, phase: number): number => {
            const nx = x / Math.max(width, 640)
            // Asymmetric broad ridges & valleys gently undulating as scroll advances
            const w1 = Math.sin(nx * 10.2 + seed * 2.1 + phase * 0.32) * (h * 0.175)
            const w2 = Math.sin(nx * 20.8 - seed * 1.4 - phase * 0.24) * (h * 0.11)
            const w3 = Math.sin(nx * 41.5 + seed * 3.7 + phase * 0.48) * (h * 0.052)
            // Multi-octave fibrous torn paper crags that ripple organically ONLY with scroll phase
            const f1 = valueNoise1D(x * 0.032 + phase * 0.46, seed + 1.1) * 7.8
            const f2 = valueNoise1D(x * 0.095 - phase * 0.68, seed + 4.7) * 3.9
            const f3 = valueNoise1D(x * 0.24 + phase * 0.38, seed + 9.3) * 2.0
            const raw = midY + w1 + w2 + w3 + f1 + f2 + f3
            return Math.max(12, Math.min(h - 12, raw))
        }

        const renderFrame = (phase: number) => {
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
            ctx.clearRect(0, 0, width, h)

            const step = 2
            const count = Math.ceil(width / step) + 1
            const xs = new Float32Array(count)
            const ys = new Float32Array(count)

            for (let i = 0; i < count; i++) {
                const x = Math.min(width, i * step)
                xs[i] = x
                ys[i] = getTearY(x, phase)
            }

            // 1. Soft dark smoky charred-paper dissolve ribbon on the dark-scene side
            ctx.save()
            ctx.beginPath()
            ctx.moveTo(xs[0], ys[0])
            for (let i = 1; i < count; i++) ctx.lineTo(xs[i], ys[i])
            for (let i = count - 1; i >= 0; i--) {
                const depth = 18 + Math.abs(valueNoise1D(xs[i] * 0.045 + phase * 0.28, seed + 13.1)) * 20
                ctx.lineTo(xs[i], ys[i] + darkDir * depth)
            }
            ctx.closePath()
            const smokeGrad =
                solidSide === "bottom"
                    ? ctx.createLinearGradient(0, midY - 40, 0, midY + 12)
                    : ctx.createLinearGradient(0, midY - 12, 0, midY + 40)
            if (solidSide === "bottom") {
                smokeGrad.addColorStop(0, "rgba(6, 9, 12, 0)")
                smokeGrad.addColorStop(0.62, "rgba(10, 14, 18, 0.38)")
                smokeGrad.addColorStop(1, "rgba(16, 20, 22, 0.62)")
            } else {
                smokeGrad.addColorStop(0, "rgba(16, 20, 22, 0.62)")
                smokeGrad.addColorStop(0.38, "rgba(10, 14, 18, 0.38)")
                smokeGrad.addColorStop(1, "rgba(6, 9, 12, 0)")
            }
            ctx.fillStyle = smokeGrad
            ctx.fill()
            ctx.restore()

            // 2. Solid parchment paper fill (#F7F7EE) clipped cleanly to the jagged contour
            ctx.save()
            ctx.beginPath()
            ctx.moveTo(0, ys[0])
            for (let i = 1; i < count; i++) ctx.lineTo(xs[i], ys[i])
            if (solidSide === "bottom") {
                ctx.lineTo(width, h + 2)
                ctx.lineTo(0, h + 2)
            } else {
                ctx.lineTo(width, -2)
                ctx.lineTo(0, -2)
            }
            ctx.closePath()
            ctx.fillStyle = solidColor
            ctx.fill()
            ctx.restore()

            // 3. Stippled torn paper fibers & ash speckles anchored to the scroll phase
            for (let i = 0; i < STIPPLE_COUNT; i++) {
                const s = stipples[i]
                const sx = ((((s.u + phase * 0.004 * (s.side > 0 ? 1 : -0.45)) % 1) + 1) % 1) * width
                const idx = Math.min(count - 1, Math.max(0, Math.round(sx / step)))
                const jitter = Math.sin(phase * 1.1 + s.driftPhase) * 1.8
                if (s.side > 0) {
                    const sy = ys[idx] + darkDir * (s.dist + jitter)
                    const fade = Math.max(0, 1 - s.dist / 25)
                    ctx.fillStyle = "rgba(238, 243, 248, " + (s.alpha * fade * 1.2).toFixed(3) + ")"
                    ctx.fillRect(sx, sy, s.size, s.size)
                } else {
                    const pDist = s.dist * 0.62
                    const sy = ys[idx] - darkDir * (pDist + jitter * 0.5)
                    const fade = Math.max(0, 1 - pDist / 15)
                    ctx.fillStyle = "rgba(41, 41, 25, " + (s.alpha * fade * 0.98).toFixed(3) + ")"
                    ctx.fillRect(sx, sy, s.size * 0.9, s.size * 0.9)
                }
            }

            // 4. Crisp luminous pure-white torn-fiber rim hugging every crag
            ctx.save()
            ctx.lineJoin = "round"
            ctx.lineCap = "round"

            ctx.beginPath()
            ctx.moveTo(xs[0], ys[0] + darkDir * 0.7)
            for (let i = 1; i < count; i++) ctx.lineTo(xs[i], ys[i] + darkDir * 0.7)
            ctx.strokeStyle = "rgba(255, 255, 255, 0.38)"
            ctx.lineWidth = 6.8
            ctx.shadowColor = "rgba(255, 255, 255, 0.92)"
            ctx.shadowBlur = 13
            ctx.stroke()

            ctx.beginPath()
            ctx.moveTo(xs[0], ys[0])
            for (let i = 1; i < count; i++) {
                const micro = valueNoise1D(xs[i] * 0.35 + phase * 0.9, seed + 21.7) * 1.25
                ctx.lineTo(xs[i], ys[i] + micro)
            }
            ctx.strokeStyle = "rgba(255, 255, 255, 0.98)"
            ctx.lineWidth = 2.7
            ctx.shadowColor = "rgba(255, 255, 255, 0.96)"
            ctx.shadowBlur = 6
            ctx.stroke()

            ctx.beginPath()
            ctx.moveTo(xs[0], ys[0] + darkDir * 2.4)
            for (let i = 1; i < count; i++) {
                const wisp = valueNoise1D(xs[i] * 0.18 - phase * 0.75, seed + 33.3) * 2.3
                ctx.lineTo(xs[i], ys[i] + darkDir * (2.4 + Math.abs(wisp)))
            }
            ctx.strokeStyle = "rgba(255, 255, 255, 0.48)"
            ctx.lineWidth = 1.2
            ctx.shadowBlur = 2
            ctx.stroke()
            ctx.restore()

            // 5. Crisp tiny pure-white light motes near the tear (glide with scroll, freeze still when stopped!)
            ctx.save()
            for (let i = 0; i < MOTE_COUNT; i++) {
                const m = motes[i]
                const uNow = ((((m.u + phase * m.scrollSpeedX) % 1) + 1) % 1)
                const mx = uNow * width
                const idx = Math.min(count - 1, Math.max(0, Math.round(mx / step)))
                const bob = Math.sin(phase * m.floatFreq + m.twinklePhase) * m.floatAmp
                const my = ys[idx] + darkDir * (m.baseOff + bob)
                if (my < 2 || my > h - 2) continue

                const twinkle = 0.42 + 0.58 * (0.5 + 0.5 * Math.sin(phase * m.twinkleFreq + m.twinklePhase))
                const alpha = m.bright ? Math.min(1, twinkle * 1.08) : twinkle * 0.84

                if (m.bright) {
                    const g = ctx.createRadialGradient(mx, my, 0, mx, my, m.r * 3.6)
                    g.addColorStop(0, "rgba(255, 255, 255, " + alpha.toFixed(3) + ")")
                    g.addColorStop(0.42, "rgba(244, 248, 255, " + (alpha * 0.48).toFixed(3) + ")")
                    g.addColorStop(1, "rgba(255, 255, 255, 0)")
                    ctx.fillStyle = g
                    ctx.beginPath()
                    ctx.arc(mx, my, m.r * 3.6, 0, Math.PI * 2)
                    ctx.fill()
                }

                ctx.fillStyle = "rgba(255, 255, 255, " + alpha.toFixed(3) + ")"
                ctx.beginPath()
                ctx.arc(mx, my, m.r, 0, Math.PI * 2)
                ctx.fill()
            }
            ctx.restore()
        }

        const getScrollPhase = () => {
            if (typeof window === "undefined") return 1.4
            return 1.4 + (window.scrollY || window.pageYOffset || 0) * 0.014
        }

        let currentPhase = getScrollPhase()
        let targetPhase = currentPhase
        let rafId = 0

        // Immediate static paint at current scroll position
        renderFrame(currentPhase)

        if (!enableMotion || isCanvas || typeof window === "undefined") {
            return () => {}
        }

        const tick = () => {
            const diff = targetPhase - currentPhase
            if (Math.abs(diff) < 0.0005) {
                currentPhase = targetPhase
                renderFrame(currentPhase)
                rafId = 0 // Completely stop RAF when scroll stops -> 100% still!
                return
            }
            currentPhase += diff * 0.24
            renderFrame(currentPhase)
            rafId = requestAnimationFrame(tick)
        }

        const onScroll = () => {
            targetPhase = getScrollPhase()
            if (!rafId) {
                rafId = requestAnimationFrame(tick)
            }
        }

        window.addEventListener("scroll", onScroll, { passive: true })

        let ro: ResizeObserver | null = null
        if (typeof ResizeObserver !== "undefined" && canvas.parentElement) {
            ro = new ResizeObserver(() => {
                resize()
                renderFrame(currentPhase)
            })
            ro.observe(canvas.parentElement)
        }

        return () => {
            if (rafId) cancelAnimationFrame(rafId)
            window.removeEventListener("scroll", onScroll)
            ro?.disconnect()
        }
    }, [solidSide, solidColor, h, seed, enableMotion, isCanvas])

    const hasExplicitEdge = Boolean(style && (style.top !== undefined || style.bottom !== undefined))
    return (
        <div
            data-fx-tag={fxTag}
            style={{
                position: hasExplicitEdge ? "absolute" : "relative",
                left: 0,
                right: 0,
                width: "100%",
                height: h,
                zIndex,
                pointerEvents: "none",
                overflow: "hidden",
                ...style,
            }}
        >
            <canvas ref={canvasRef} style={{ display: "block", width: "100%", height: "100%" }} />
        </div>
    )
}

OrganicTornEdge.defaultProps = {
    solidSide: "bottom",
    solidColor: "#F7F7EE",
    edgeHeight: 114,
    seed: 1.7,
    enableMotion: true,
    zIndex: 20,
    fxTag: "[FX-TORN-PAPER]",
}

addPropertyControls(OrganicTornEdge, {
    solidSide: {
        type: ControlType.Enum,
        title: "Paper Side",
        options: ["bottom", "top"],
        optionTitles: ["Paper Below (Top Edge)", "Paper Above (Bottom Edge)"],
        defaultValue: "bottom",
    },
    solidColor: { type: ControlType.Color, title: "Paper Color", defaultValue: "#F7F7EE" },
    edgeHeight: { type: ControlType.Number, title: "Edge Height", min: 48, max: 200, defaultValue: 114 },
    seed: { type: ControlType.Number, title: "Seed", min: 0.1, max: 50, step: 0.1, defaultValue: 1.7 },
    enableMotion: { type: ControlType.Boolean, title: "Scroll Motion", defaultValue: true },
    fxTag: { type: ControlType.String, title: "FX Tag", defaultValue: "[FX-TORN-PAPER]" },
})
