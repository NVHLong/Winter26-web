import * as React from "react"
import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { addPropertyControls, ControlType, RenderTarget } from "../lib/framer-shim"
import { useInViewport } from "./useInViewport.tsx"

const FINANCE_ACCOUNTS = [
    { name: "Main Treasury", balance: "$184,920.40", apy: "4.15% APY", note: "Instant payout settlement with zero monthly fees and automated tax sub-buckets." },
    { name: "Inventory Reserve", balance: "$62,400.00", apy: "Auto-transfer 12%", note: "Ring-fence COGS automatically from every settled order before seasonal restocks." },
    { name: "Capital Line", balance: "$250,000 Pre-approved", apy: "Remit with sales", note: "Draw non-dilutive inventory funding in 24 hours directly inside Shopify Finance." },
]

const FINANCE_DIR = [
    { title: "Automated US & EU tax filing", desc: "Calculate, collect, and remit multi-state sales tax and VAT without spreadsheets." },
    { title: "Multi-currency treasury accounts", desc: "Hold and pay suppliers in USD, EUR, GBP, and CAD without double FX conversion." },
    { title: "Virtual team expense cards", desc: "Issue per-campaign ad spend and studio prop cards with live receipt matching." },
    { title: "Shopify Credit cashback", desc: "Earn automatic 3% rewards on your highest monthly spend category." },
    { title: "Real-time payout reconciliation", desc: "Sync net payouts, fees, and chargebacks cleanly to NetSuite, Xero, and QuickBooks." },
    { title: "Automated bill pay", desc: "Scan supplier PDFs and schedule ACH or wire releases from Balance." },
    { title: "Margin & contribution analytics", desc: "Monitor landed SKU profitability live after ad spend and duties." },
    { title: "Instant dispute evidence kits", desc: "Auto-compile carrier delivery proofs and AVS signals to win chargebacks." },
]

interface Props {
    financeImage?: string
    oilSilkTexture?: string
    chapterTitle: string
    leadText: string
    effectTagFinance?: string
    enableMotion: boolean
    style?: React.CSSProperties
}

/**
 * Chapter X (#finance) — Nocturnal Treasury + Balance Switcher + Asymmetric 6+3+3 Bento Grid
 * Tags: [IMG-B2B-FINANCE-BG], [FX-FINANCE-PULSE], [FX-TORN-PAPER]
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight fixed
 */
export default function FinanceStage(props: Props) {
    const { financeImage, oilSilkTexture, chapterTitle, leadText, effectTagFinance = "[FX-FINANCE-PULSE]", enableMotion } = props
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const rootRef = useRef<HTMLDivElement>(null)
    const openerRef = useRef<HTMLDivElement>(null)
    const pinRef = useRef<HTMLDivElement>(null)
    const [accIdx, setAccIdx] = useState(0)
    const [isCompact, setIsCompact] = useState(false)
    const bgRef = useRef<HTMLDivElement>(null)
    const ladyRef = useRef<HTMLDivElement>(null)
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

    const firstChar = leadText ? leadText.charAt(0) : "C"
    const restText = leadText ? leadText.slice(1) : ""
    const curAcc = FINANCE_ACCOUNTS[accIdx] || FINANCE_ACCOUNTS[0]

    return (
        <div
            ref={rootRef}
            id="finance"
            data-chapter-id="finance"
            style={{
                position: "relative",
                width: "100%",
                height: "100%",
                backgroundColor: "#090D0B",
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
                    if (bgRef.current) bgRef.current.style.transform = "translate3d(" + (-mx * 10).toFixed(1) + "px," + (-my * 6).toFixed(1) + "px,0)"
                    if (ladyRef.current) ladyRef.current.style.transform = "translate3d(" + (mx * 16).toFixed(1) + "px," + (my * 8).toFixed(1) + "px,0)"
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
                            src={financeImage}
                            alt=""
                            data-img-tag="[IMG-FINANCE-BG]"
                            loading="lazy"
                            decoding="async"
                            style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                                objectPosition: "18% 20%",
                                display: "block",
                            }}
                        />
                    </div>
                    {/* Layer 2 (SUBJECT): Separated 2.5D Renaissance Noblewoman holding mint Balance iPhone [IMG-FINANCE-LADY][FX-FINANCE-LADY-MOTION] */}
                    <div
                        ref={ladyRef}
                        data-img-tag="[IMG-FINANCE-LADY]"
                        data-fx-tag="[FX-FINANCE-LADY-MOTION]"
                        style={{
                            position: "absolute",
                            right: isCompact ? "-10%" : "1.5%",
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
                            src="./finance-lady-fg.webp"
                            alt="Isolated Renaissance noblewoman holding Shopify Balance iPhone"
                            decoding="async"
                            animate={animateOn ? { scaleY: [1, 1.015, 1], y: [0, -3, 0], rotate: [-0.3, 0.35, -0.3] } : { scaleY: 1, y: 0, rotate: 0 }}
                            transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
                            style={{
                                height: "100%",
                                width: "auto",
                                display: "block",
                                transformOrigin: "55% 95%",
                                filter: "drop-shadow(-12px 16px 28px rgba(4,8,14,0.68))",
                            }}
                        />
                    </div>

                    {/* Layer 3 (IN FRONT OF LADY): Mint-green Balance screen glow + orbiting gold sparkles [FX-FINANCE-SCREEN-GLOW] */}
                    <div
                        data-fx-tag="[FX-FINANCE-SCREEN-GLOW]"
                        style={{
                            position: "absolute",
                            inset: 0,
                            zIndex: 4,
                            pointerEvents: "none",
                            overflow: "hidden",
                        }}
                    >
                        <motion.div
                            animate={animateOn ? { opacity: [0.22, 0.52, 0.22], scale: [0.95, 1.1, 0.95] } : { opacity: 0.24 }}
                            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
                            style={{
                                position: "absolute",
                                right: isCompact ? "6%" : "7%",
                                top: isCompact ? "44%" : "42%",
                                width: 250,
                                height: 280,
                                borderRadius: "50%",
                                background: "radial-gradient(circle, rgba(110,231,183,0.48) 0%, rgba(52,211,153,0.16) 48%, rgba(52,211,153,0) 74%)",
                                mixBlendMode: "screen",
                            }}
                        />
                        {[
                            { x: "50%", y: "28%", s: 3, d: 3.4, del: 0.2 },
                            { x: "61%", y: "12%", s: 2.5, d: 4.1, del: 0.8 },
                            { x: "74%", y: "9%", s: 3.2, d: 3.7, del: 1.4 },
                            { x: "82%", y: "20%", s: 2.4, d: 4.4, del: 0.5 },
                            { x: "58%", y: "34%", s: 2.2, d: 3.9, del: 1.9 },
                        ].map((sp, idx) => (
                            <motion.span
                                key={"fsp" + idx}
                                animate={animateOn ? { opacity: [0.1, 1, 0.1], scale: [0.6, 1.4, 0.6] } : { opacity: 0.2 }}
                                transition={{ duration: sp.d, delay: sp.del, repeat: Infinity, ease: "easeInOut" }}
                                style={{
                                    position: "absolute",
                                    left: sp.x,
                                    top: sp.y,
                                    width: sp.s,
                                    height: sp.s,
                                    borderRadius: "50%",
                                    backgroundColor: "#FFF4C2",
                                    boxShadow: "0 0 10px 2px rgba(246, 206, 98, 0.85)",
                                }}
                            />
                        ))}
                    </div>
                    <div
                        style={{
                            position: "absolute",
                            inset: 0,
                            background: "linear-gradient(90deg, rgba(6,8,12,0.88) 0%, rgba(6,8,12,0.44) 46%, rgba(6,8,12,0.06) 100%)",
                        }}
                    />

                    {/* [FX-FINANCE-COINS] 9 animated 3D-CSS spinning antique gold & dark coins floating in an arc above raised hand */}
                    {!isCompact && (
                        <div
                            data-fx-tag="[FX-FINANCE-COINS]"
                            style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 4, perspective: 700 }}
                        >
                            {[
                                { x: "48%", y: "34%", s: 28, dur: 4.2, d: 0.0, tilt: 14 },
                                { x: "52%", y: "22%", s: 32, dur: 3.6, d: 0.4, tilt: -18 },
                                { x: "57%", y: "14%", s: 26, dur: 4.8, d: 0.9, tilt: 10 },
                                { x: "63%", y: "9%",  s: 34, dur: 3.9, d: 1.3, tilt: -12 },
                                { x: "70%", y: "7%",  s: 29, dur: 4.5, d: 0.2, tilt: 22 },
                                { x: "77%", y: "10%", s: 31, dur: 3.8, d: 1.1, tilt: -15 },
                                { x: "83%", y: "16%", s: 25, dur: 4.9, d: 0.6, tilt: 16 },
                                { x: "54%", y: "30%", s: 22, dur: 3.4, d: 1.5, tilt: -20 },
                                { x: "60%", y: "23%", s: 24, dur: 4.1, d: 0.8, tilt: 12 },
                            ].map((c, idx) => (
                                <motion.div
                                    key={idx}
                                    animate={
                                        animateOn
                                            ? {
                                                  y: [0, -10, 4, 0],
                                                  rotateY: [0, 360],
                                                  rotateZ: [c.tilt - 6, c.tilt + 6, c.tilt - 6],
                                              }
                                            : undefined
                                    }
                                    transition={{
                                        y: { duration: c.dur, delay: c.d, repeat: Infinity, ease: "easeInOut" },
                                        rotateY: { duration: c.dur * 0.9, delay: c.d, repeat: Infinity, ease: "linear" },
                                        rotateZ: { duration: c.dur * 1.2, delay: c.d, repeat: Infinity, ease: "easeInOut" },
                                    }}
                                    style={{
                                        position: "absolute",
                                        left: c.x,
                                        top: c.y,
                                        width: c.s,
                                        height: c.s,
                                        borderRadius: "50%",
                                        background: "radial-gradient(circle at 32% 28%, #FFF2B2 0%, #D4AF37 38%, #6B4E14 78%, #1C1609 100%)",
                                        border: "1.5px solid rgba(255, 236, 168, 0.85)",
                                        boxShadow: "0 4px 16px rgba(212, 175, 55, 0.42), inset 0 0 6px rgba(255, 255, 255, 0.35)",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        fontSize: Math.round(c.s * 0.38),
                                        fontWeight: 700,
                                        color: "rgba(38, 28, 10, 0.72)",
                                        fontFamily: "'Instrument Serif', Georgia, serif",
                                    }}
                                >
                                    ✦
                                </motion.div>
                            ))}
                        </div>
                    )}

                    <div style={{ position: "relative", zIndex: 5, maxWidth: 860 }}>
                        <h2 style={{ margin: 0, fontSize: isCompact ? 64 : "clamp(76px, 9.5vw, 152px)", fontWeight: 700, lineHeight: 0.9, letterSpacing: "-0.03em", color: "#F7F7EE" }}>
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
                            data-fx-tag={effectTagFinance}
                            style={{
                                maxWidth: 540,
                                backgroundColor: "rgba(11, 16, 13, 0.92)",
                                border: "1px solid rgba(124, 232, 178, 0.3)",
                                padding: 18,
                            }}
                        >
                            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
                                {FINANCE_ACCOUNTS.map((a, idx) => (
                                    <button
                                        key={a.name}
                                        type="button"
                                        onClick={() => setAccIdx(idx)}
                                        style={{
                                            border: idx === accIdx ? "1px solid #7CE8B2" : "1px solid rgba(247,247,238,0.22)",
                                            backgroundColor: idx === accIdx ? "#7CE8B2" : "transparent",
                                            color: idx === accIdx ? "#09140E" : "#F7F7EE",
                                            borderRadius: 9999,
                                            padding: "5px 12px",
                                            fontSize: 11,
                                            fontWeight: 700,
                                            cursor: "pointer",
                                        }}
                                    >
                                        {a.name}
                                    </button>
                                ))}
                            </div>
                            <div style={{ display: "flex", alignItems: "baseline", gap: 14, flexWrap: "wrap", marginBottom: 4 }}>
                                <span style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-0.03em" }}>{curAcc.balance}</span>
                                <span style={{ fontSize: 12, fontWeight: 700, color: "#7CE8B2" }}>{curAcc.apy}</span>
                            </div>
                            <div style={{ fontSize: 13, lineHeight: 1.4, color: "rgba(247,247,238,0.8)" }}>{curAcc.note}</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* PART B: ASYMMETRIC 6 + 3 + 3 BENTO + 8-ITEM DIRECTORY */}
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

                <div style={{ display: "grid", gridTemplateColumns: isCompact ? "1fr" : "2fr 1fr 1fr", gap: 14 }}>
                    <div style={{ padding: 14, backgroundImage: oilSilkTexture ? `url(${oilSilkTexture})` : undefined, backgroundSize: "cover", backgroundPosition: "30% 40%", backgroundColor: "#292919" }}>
                        <div style={{ backgroundColor: "#FFFFFF", padding: 20, height: "100%", boxSizing: "border-box" }}>
                            <div style={{ fontSize: 10, fontWeight: 700, color: "#15803D", letterSpacing: "0.06em", marginBottom: 8 }}>SHOPIFY BALANCE</div>
                            <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Unified business banking & yield</div>
                            <p style={{ margin: 0, fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 21, lineHeight: 1.08, color: "#5C5C4E" }}>
                                Receive payouts as soon as the next business day, earn competitive APY, and automate tax buckets effortlessly.
                            </p>
                        </div>
                    </div>
                    <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #DCDCD0", padding: 20 }}>
                        <div style={{ fontSize: 10, fontWeight: 700, color: "#909083", letterSpacing: "0.06em", marginBottom: 8 }}>CAPITAL</div>
                        <div style={{ fontSize: 17, fontWeight: 700, marginBottom: 6 }}>Instant funding offers</div>
                        <p style={{ margin: 0, fontSize: 13, lineHeight: 1.38, color: "#5C5C4E" }}>Tailored working capital based on real-time store momentum with zero credit checks.</p>
                    </div>
                    <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #DCDCD0", padding: 20 }}>
                        <div style={{ fontSize: 10, fontWeight: 700, color: "#909083", letterSpacing: "0.06em", marginBottom: 8 }}>COMPLIANCE</div>
                        <div style={{ fontSize: 17, fontWeight: 700, marginBottom: 6 }}>Automated tax filings</div>
                        <p style={{ margin: 0, fontSize: 13, lineHeight: 1.38, color: "#5C5C4E" }}>File state and international VAT returns on autopilot directly from Shopify Tax.</p>
                    </div>
                </div>

                <div>
                    <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", color: "#909083", marginBottom: 16 }}>
                        MORE IN FINANCE · CHAPTER X
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: isCompact ? "1fr" : "1fr 1fr", gap: "16px 34px", borderTop: "1px solid #DCDCD0", paddingTop: 20 }}>
                        {FINANCE_DIR.map((item) => (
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

FinanceStage.defaultProps = {
    financeImage: "./finance-night-clean-bg.webp",
    oilSilkTexture: "https://framerusercontent.com/images/CFvgVHEoCt7pzQdm0soRkMGYDw.jpg",
    chapterTitle: "Finance",
    leadText: "Control cash flow, treasury yield, and global tax compliance from one illuminated ledger.",
    effectTagFinance: "[FX-FINANCE-PULSE]",
    enableMotion: true,
}

addPropertyControls(FinanceStage, {
    financeImage: { type: ControlType.Image, title: "Ledger 2D Art" },
    oilSilkTexture: { type: ControlType.Image, title: "Oil Silk BG" },
    chapterTitle: { type: ControlType.String, title: "Title", defaultValue: "Finance" },
    leadText: { type: ControlType.String, title: "Lead Quote", displayTextArea: true, defaultValue: "Control cash flow, treasury yield, and global tax compliance from one illuminated ledger." },
    effectTagFinance: { type: ControlType.String, title: "Tag: Finance FX", defaultValue: "[FX-FINANCE-PULSE]" },
    enableMotion: { type: ControlType.Boolean, title: "2.5D Motion", defaultValue: true },
})
