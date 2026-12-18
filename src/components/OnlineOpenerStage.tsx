import * as React from "react"
import OrganicTornEdge from "./OrganicTornEdge.tsx"
import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { addPropertyControls, ControlType, RenderTarget } from "../lib/framer-shim"
import { useInViewport } from "./useInViewport.tsx"

interface Props {
    onlineImage?: string
    chapterTitle: string
    leadText: string
    imageTagOnline?: string
    effectTagParallax?: string
    enableMotion: boolean
    style?: React.CSSProperties
}

/**
 * Chapter III (#online) Opener — Crimson Velvet Cloaked Figure + Golden Storefront Wireframe Sky
 * Tags: [IMG-ONLINE-BG], [FX-ONLINE-PARALLAX]
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight fixed
 */
export default function OnlineOpenerStage(props: Props) {
    const {
        onlineImage,
        chapterTitle,
        leadText,
        imageTagOnline = "[IMG-ONLINE-BG]",
        effectTagParallax = "[FX-ONLINE-PARALLAX]",
        enableMotion,
    } = props

    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const rootRef = useRef<HTMLDivElement>(null)
    const pinWrapRef = useRef<HTMLDivElement>(null)

    // Zero-JS GPU sticky handled natively by CSS position: sticky
    const bgRef = useRef<HTMLDivElement>(null)
    const figRef = useRef<HTMLDivElement>(null)
    const inView = useInViewport(rootRef, "260px")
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

    const animateOn = enableMotion && !isCanvas && inView
    const firstChar = leadText ? leadText.charAt(0) : "D"
    const restText = leadText ? leadText.slice(1) : ""

    return (
        <div
            ref={rootRef}
            data-fx-tag={effectTagParallax}
            onMouseMove={(e) => {
                if (!animateOn) return
                const r = e.currentTarget.getBoundingClientRect()
                const mx = (e.clientX - r.left) / r.width - 0.5
                const my = (e.clientY - r.top) / r.height - 0.5
                if (bgRef.current) bgRef.current.style.transform = "translate3d(" + (-mx * 14).toFixed(1) + "px," + (-my * 8).toFixed(1) + "px,0)"
                if (figRef.current) figRef.current.style.transform = "translate3d(" + (mx * 16).toFixed(1) + "px," + (my * 7).toFixed(1) + "px,0)"
            }}
            style={{
                position: "relative",
                width: "100%",
                height: "100%",
                minHeight: 740,
                backgroundColor: "#142636",
                color: "#F7F7EE",
                overflow: "visible",
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                ...props.style,
            }}
        >
            <div
                ref={pinWrapRef}
                style={{
                    position: isCanvas ? "relative" : "sticky", top: 0,
                    width: "100%",
                    height: "100%",
                    minHeight: 740,
                    overflow: "hidden",
                }}
            >
            <div
                ref={bgRef}
                style={{ position: "absolute", inset: "-3%", transition: "transform 220ms ease-out" }}
            >
                <img
                    src={onlineImage}
                    alt="Classical wireframe architecture sky backdrop"
                    data-img-tag={imageTagOnline}
                    loading="lazy"
                    decoding="async"
                    style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: isCompact ? "75% 45%" : "68% 45%",
                        display: "block",
                    }}
                />
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        background:
                            "linear-gradient(90deg, rgba(14,26,38,0.68) 0%, rgba(14,26,38,0.28) 54%, rgba(14,26,38,0.08) 100%)",
                    }}
                />
            </div>

            {/* Layer 2 (BEHIND FIGURE): Golden Architectural Wireframe Light-Sweep + Sunlit Cloud Drift */}
            <div
                data-fx-tag="[FX-ONLINE-WIREFRAME-GLOW]"
                style={{
                    position: "absolute",
                    inset: 0,
                    zIndex: 2,
                    pointerEvents: "none",
                    overflow: "hidden",
                }}
            >
                <motion.div
                    animate={animateOn ? { x: ["-20%", "22%", "-20%"], opacity: [0.14, 0.36, 0.14] } : { opacity: 0.18 }}
                    transition={{ duration: 9.2, repeat: Infinity, ease: "easeInOut" }}
                    style={{
                        position: "absolute",
                        top: "4%",
                        right: "4%",
                        width: "54%",
                        height: "48%",
                        background: "radial-gradient(ellipse at 50% 45%, rgba(255,226,154,0.38) 0%, rgba(255,210,120,0.10) 52%, rgba(255,210,120,0) 76%)",
                        mixBlendMode: "screen",
                    }}
                />
                <motion.div
                    animate={animateOn ? { x: ["-8%", "10%", "-8%"], opacity: [0.1, 0.24, 0.1] } : { opacity: 0.12 }}
                    transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
                    style={{
                        position: "absolute",
                        bottom: "24%",
                        left: "6%",
                        width: "46%",
                        height: "32%",
                        background: "radial-gradient(ellipse at 50% 50%, rgba(255,244,218,0.28) 0%, rgba(255,244,218,0) 74%)",
                        mixBlendMode: "screen",
                    }}
                />
            </div>

            {/* Layer 3 (SUBJECT): Separated 2.5D Crimson-Cloaked Figure [IMG-ONLINE-FIGURE][FX-ONLINE-FIGURE-MOTION] */}
            <div
                ref={figRef}
                data-img-tag="[IMG-ONLINE-FIGURE]"
                data-fx-tag="[FX-ONLINE-FIGURE-MOTION]"
                style={{
                    position: "absolute",
                    right: isCompact ? "-6%" : "4.5%",
                    bottom: "-1%",
                    height: isCompact ? "68%" : "86%",
                    zIndex: 3,
                    pointerEvents: "none",
                    transition: "transform 220ms ease-out",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "flex-end",
                }}
            >
                <motion.img
                    src="./online-figure-fg.webp"
                    alt="Isolated Renaissance figure in flowing crimson velvet cloak"
                    decoding="async"
                    animate={
                        animateOn
                            ? { scaleY: [1, 1.018, 1], y: [0, -4, 0], rotate: [-0.45, 0.65, -0.45] }
                            : { scaleY: 1, y: 0, rotate: 0 }
                    }
                    transition={{ duration: 6.4, repeat: Infinity, ease: "easeInOut" }}
                    style={{
                        height: "100%",
                        width: "auto",
                        display: "block",
                        transformOrigin: "50% 94%",
                        filter: "drop-shadow(-10px 18px 26px rgba(10,18,28,0.52))",
                    }}
                />
            </div>

            <div
                style={{
                    position: "relative",
                    zIndex: 4,
                    padding: isCompact ? "52px 20px 80px 20px" : "76px 48px 96px 268px",
                    maxWidth: 1280,
                }}
            >
                <h2
                    style={{
                        margin: 0,
                        fontSize: isCompact ? 68 : "clamp(72px, 9.5vw, 152px)",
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
                        maxWidth: 560,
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

                <span
                    style={{
                        display: "inline-flex",
                        alignItems: "center",
                        padding: "6px 12px",
                        borderRadius: 9999,
                        border: "1px solid rgba(247, 247, 238, 0.4)",
                        backgroundColor: "rgba(14, 26, 38, 0.45)",
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: "0.05em",
                    }}
                >
                    CHAPTER III · ROLLOUTS &amp; SIMGYM NEXT
                </span>
            </div>

            </div>
            {/* Pinned behind rising Online Parchment (OnlineInteractiveAndTinker) so paper wipes UP OVER Chapter III! */}
        </div>
    )
}

OnlineOpenerStage.defaultProps = {
    onlineImage: "./online-sky-clean-bg.webp",
    chapterTitle: "Online",
    leadText: "Design, test, and time every storefront launch with precision before the world sees it.",
    imageTagOnline: "[IMG-ONLINE-BG]",
    effectTagParallax: "[FX-ONLINE-PARALLAX]",
    enableMotion: true,
}

addPropertyControls(OnlineOpenerStage, {
    onlineImage: { type: ControlType.Image, title: "Online 2D Art" },
    chapterTitle: { type: ControlType.String, title: "Title", defaultValue: "Online" },
    leadText: {
        type: ControlType.String,
        title: "Lead Quote",
        displayTextArea: true,
        defaultValue: "Design, test, and time every storefront launch with precision before the world sees it.",
    },
    imageTagOnline: { type: ControlType.String, title: "Tag: Online IMG", defaultValue: "[IMG-ONLINE-BG]" },
    effectTagParallax: { type: ControlType.String, title: "Tag: Parallax FX", defaultValue: "[FX-ONLINE-PARALLAX]" },
    enableMotion: { type: ControlType.Boolean, title: "2.5D Motion", defaultValue: true },
})
