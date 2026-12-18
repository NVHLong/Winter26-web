# Shopify Editions | Winter ’26 — The Renaissance Edition (2D/2.5D React Clone)

Bản đóng gói production độc lập bằng **React 18 + Vite + TypeScript + Framer Motion + Lenis Smooth Scroll**, xuất đầy đủ 12 chương (`I — Sidekick` → `XII — Developer`) cùng hệ thống Tag `[IMG-*]` / `[FX-*]` từ dự án Framer gốc.

## Chạy cục bộ (Local Development)

```bash
npm install
npm run dev
```

Mở trình duyệt tại `http://localhost:5173`.

## Build Production

```bash
npm run build
npm run preview
```

Thư mục xuất bản tĩnh nằm tại `dist/` — có thể deploy trực tiếp lên **Vercel**, **Netlify**, hoặc **Cloudflare Pages**.

## Điểm nổi bật kỹ thuật

- **12 chương hoàn chỉnh (I–XII):** Intro màn đen Vitruvian → Hero 2 nhân vật chạm tay bùng sáng đốt giấy trắng (`[FX-PAPER-BURN-DISSOLVE]`) → Sidekick → Agentic → Online & Tinker → Retail POS Scrollytelling → Marketing → Checkout → Operations → Shop app → B2B → Finance → Shipping → Developer Da Vinci Sketchbook & MCP Console.
- **Lenis Smooth Scroll 60fps:** Cuộn mượt quán tính đồng bộ toàn bộ scroll choreography, mép giấy xé hữu cơ ở Chương I–III, và thanh điều hướng TopNavbar + DockingSidebar tự đổi theme sáng/tối theo từng dải DOM.
- **Tối ưu GPU:** `IntersectionObserver` tự tạm dừng toàn bộ canvas và animation ngoài màn hình; mouse parallax qua DOM `translate3d` (0 re-render React); không dùng `backdropFilter: blur(...)` gây nặng khi cuộn.
- **Hệ thống Tag đầy đủ:** Xem [TAG_REGISTRY.md](./TAG_REGISTRY.md) để tra cứu và thay thế nhanh mọi hình ảnh `[IMG-*]` & hiệu ứng `[FX-*]`.
