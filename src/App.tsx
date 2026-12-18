import * as React from "react"
import { useEffect } from "react"
import Lenis from "lenis"

import TopNavbar from "./components/TopNavbar"
import DockingSidebar from "./components/DockingSidebar"
import RenaissanceHeroStage from "./components/RenaissanceHeroStage"
import OrganicTornEdge from "./components/OrganicTornEdge"
import SidekickEditorialAndSkills from "./components/SidekickEditorialAndSkills"
import AgenticStage from "./components/AgenticStage"
import OnlineOpenerStage from "./components/OnlineOpenerStage"
import OnlineInteractiveAndTinker from "./components/OnlineInteractiveAndTinker"
import RetailScrollytellingStage from "./components/RetailScrollytellingStage"
import MarketingStage from "./components/MarketingStage"
import CheckoutStage from "./components/CheckoutStage"
import OperationsStage from "./components/OperationsStage"
import ShopAppStage from "./components/ShopAppStage"
import B2BStage from "./components/B2BStage"
import FinanceStage from "./components/FinanceStage"
import ShippingStage from "./components/ShippingStage"
import DeveloperStage from "./components/DeveloperStage"

function withDefaults(
  Comp: any,
  overrides?: Record<string, any>
) {
  const merged = { ...(Comp.defaultProps || {}), ...(overrides || {}) }
  return <Comp {...merged} />
}

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.6,
    })

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  return (
    <div style={{ position: "relative", width: "100%", backgroundColor: "#05080D" }}>
      {/* Fixed Global Top Navbar [FX-SCROLL-THEME-NAV] */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: 50,
          zIndex: 50,
          pointerEvents: "auto",
        }}
      >
        {withDefaults(TopNavbar, {
          brandTitle: "Shopify Editions",
          editionTag: "Winter ’26",
          ctaLabel: "Start for free",
          lightStartY: 2560,
          lightEndY: 4280,
          effectTagNav: "[FX-SCROLL-THEME-NAV]",
        })}
      </div>

      {/* Fixed Docking Chapter Rail [FX-DOCKING-RAIL] */}
      <div
        className="docking-sidebar-shell"
        style={{
          position: "fixed",
          top: 50,
          left: 0,
          width: 240,
          height: "calc(100vh - 50px)",
          zIndex: 40,
          overflow: "visible",
          pointerEvents: "none",
        }}
      >
        {withDefaults(DockingSidebar, {
          dockScrollY: 1100,
          lightStartY: 2560,
          lightEndY: 4280,
          agenticStartY: 3460,
          onlineStartY: 5180,
          effectTagRail: "[FX-DOCKING-RAIL]",
        })}
      </div>

      <main style={{ position: "relative", width: "100%" }}>
        {/* 01–02 Intro, Hero Skate Morph, Paper Burn & Chapter I Sidekick */}
        <section
          id="top"
          data-chapter-id="sidekick"
          data-nav-theme="dark"
          style={{
            position: "relative",
            width: "100%",
            height: 2600,
            backgroundColor: "#05080D",
            zIndex: 1,
            overflow: "visible",
          }}
        >
          {withDefaults(RenaissanceHeroStage, {
            canvasPreview: "live",
            enableIntroCurtain: true,
            showDustMotes: true,
            enableMotion: true,
          })}
        </section>

        {/* 03 Chapter I — Sidekick Editorial Parchment Grid + Top/Bottom Torn Paper Edges */}
        <section
          id="sidekick"
          data-chapter-id="sidekick"
          data-nav-theme="light"
          style={{
            position: "relative",
            width: "100%",
            backgroundColor: "#F7F7EE",
            zIndex: 6,
            overflow: "visible",
          }}
        >
          {/* Top Torn Paper Edge [FX-TORN-PAPER] */}
          <div
            style={{
              position: "absolute",
              top: -112,
              left: 0,
              width: "100%",
              height: 114,
              zIndex: 18,
              pointerEvents: "none",
            }}
          >
            {withDefaults(OrganicTornEdge, {
              solidSide: "bottom",
              solidColor: "#F7F7EE",
              edgeHeight: 114,
              seed: 1.7,
              enableMotion: true,
              fxTag: "[FX-TORN-PAPER]",
            })}
          </div>

          {/* Editorial Intro Header [FX-LIGHT-PARCHMENT] */}
          <div
            className="sidekick-editorial-intro"
            style={{
              position: "relative",
              width: "100%",
              display: "flex",
              flexDirection: "column",
              gap: 20,
              color: "#292919",
            }}
          >
            <h3
              style={{
                margin: 0,
                fontFamily: "'Inter', 'Plus Jakarta Sans', sans-serif",
                fontSize: "clamp(32px, 3.6vw, 48px)",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
                color: "#292919",
              }}
            >
              Insights, proactively delivered
            </h3>
            <p
              style={{
                margin: 0,
                maxWidth: 680,
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontSize: "clamp(20px, 1.8vw, 26px)",
                letterSpacing: "-0.02em",
                lineHeight: 1.35,
                color: "#5C5C4E",
              }}
            >
              Sidekick Pulse analyzes store momentum and delivers ready-to-launch actions directly inside your workflow
              — turning raw signals into timely decisions.
            </p>
          </div>

          {/* Sidekick Carousel & Skills Constellation */}
          <div style={{ position: "relative", width: "100%", minHeight: 1420 }}>
            {withDefaults(SidekickEditorialAndSkills)}
          </div>
        </section>

        {/* 04 Chapter II — Agentic */}
        <section
          id="agentic"
          data-chapter-id="agentic"
          data-nav-theme="dark"
          style={{
            position: "relative",
            width: "100%",
            height: 900,
            backgroundColor: "#08080A",
            zIndex: 2,
            overflow: "clip",
          }}
        >
          {withDefaults(AgenticStage, { enableMotion: true })}
        </section>

        {/* 05 Chapter III — Online Opener */}
        <section
          id="online"
          data-chapter-id="online"
          data-nav-theme="dark"
          style={{
            position: "relative",
            width: "100%",
            height: 820,
            backgroundColor: "#142636",
            zIndex: 7,
            overflow: "visible",
          }}
        >
          {withDefaults(OnlineOpenerStage, { enableMotion: true })}
        </section>

        {/* 05b Chapter III — Online Rollouts, SimGym & Introducing Tinker */}
        <section
          data-chapter-id="online"
          style={{
            position: "relative",
            width: "100%",
            minHeight: 1120,
            backgroundColor: "#141510",
            zIndex: 10,
            overflow: "visible",
          }}
        >
          {withDefaults(OnlineInteractiveAndTinker)}
        </section>

        {/* 06 Chapter IV — Retail */}
        <section
          id="retail"
          data-chapter-id="retail"
          style={{
            position: "relative",
            width: "100%",
            minHeight: 1360,
            backgroundColor: "#0D1E1C",
            zIndex: 12,
            overflow: "visible",
          }}
        >
          {withDefaults(RetailScrollytellingStage, { enableMotion: true })}
        </section>

        {/* 07 Chapter V — Marketing */}
        <section
          style={{
            position: "relative",
            width: "100%",
            minHeight: 1580,
            backgroundColor: "#141D26",
            zIndex: 14,
            overflow: "visible",
          }}
        >
          {withDefaults(MarketingStage, { enableMotion: true })}
        </section>

        {/* 08 Chapter VI — Checkout */}
        <section
          style={{
            position: "relative",
            width: "100%",
            minHeight: 1440,
            backgroundColor: "#11120E",
            zIndex: 16,
            overflow: "visible",
          }}
        >
          {withDefaults(CheckoutStage, { enableMotion: true })}
        </section>

        {/* 09 Chapter VII — Operations */}
        <section
          style={{
            position: "relative",
            width: "100%",
            minHeight: 1620,
            backgroundColor: "#05080D",
            zIndex: 18,
            overflow: "visible",
          }}
        >
          {withDefaults(OperationsStage, { enableMotion: true })}
        </section>

        {/* 10 Chapter VIII — Shop app */}
        <section
          style={{
            position: "relative",
            width: "100%",
            minHeight: 1320,
            backgroundColor: "#06070F",
            zIndex: 20,
            overflow: "visible",
          }}
        >
          {withDefaults(ShopAppStage, { enableMotion: true })}
        </section>

        {/* 11 Chapter IX — B2B */}
        <section
          style={{
            position: "relative",
            width: "100%",
            minHeight: 1620,
            backgroundColor: "#14120C",
            zIndex: 22,
            overflow: "visible",
          }}
        >
          {withDefaults(B2BStage, { enableMotion: true })}
        </section>

        {/* 12 Chapter X — Finance */}
        <section
          style={{
            position: "relative",
            width: "100%",
            minHeight: 1420,
            backgroundColor: "#090D0B",
            zIndex: 24,
            overflow: "visible",
          }}
        >
          {withDefaults(FinanceStage, { enableMotion: true })}
        </section>

        {/* 13 Chapter XI — Shipping */}
        <section
          style={{
            position: "relative",
            width: "100%",
            minHeight: 1360,
            backgroundColor: "#202821",
            zIndex: 26,
            overflow: "visible",
          }}
        >
          {withDefaults(ShippingStage, { enableMotion: true })}
        </section>

        {/* 14 Chapter XII — Developer */}
        <section
          style={{
            position: "relative",
            width: "100%",
            minHeight: 2560,
            backgroundColor: "#F7F7EE",
            zIndex: 28,
            overflow: "visible",
          }}
        >
          {withDefaults(DeveloperStage)}
        </section>
      </main>
    </div>
  )
}
