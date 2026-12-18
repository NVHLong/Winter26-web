# Bảng Tra Cứu Tag Hình Ảnh & Hiệu Ứng — Winter ’26 Clone (Framer)

**Framer Project:** [https://framer.com/projects/8r3Hg2F6f7aGV4JmOr9S](https://framer.com/projects/8r3Hg2F6f7aGV4JmOr9S)  
Sau này khi bạn muốn thay đổi bất kỳ hình ảnh hoặc tinh chỉnh hiệu ứng nào, chỉ cần gọi đúng **Mã Tag (`[IMG-*]` hoặc `[FX-*]`)** bên dưới.

---

## 1. Danh Sách Tag Hình Ảnh (`[IMG-*]`)

| Mã Tag | Vị trí / Vai trò | Tên Layer / Component trong Framer | Property Control | File Local Backup |
| :--- | :--- | :--- | :--- | :--- |
| **`[IMG-HERO-BG]`** | Nền phong cảnh Tuscan Phục Hưng (Hero) | `RenaissanceHeroStage.tsx` (`cRgLcDcvY`) | `Backdrop 2D` | [hero-bg-landscape.jpg](file:///d:/Framer%20MCP/winter26-clone/assets/hero-bg-landscape.jpg) |
| **`[IMG-HERO-CHAR-L]`** | Nhân vật Adam cầm ly cà phê hồng + sneaker trắng (tách nền) | `RenaissanceHeroStage.tsx` (`cRgLcDcvY`) | `Left Character` | [hero-char-left.png](file:///d:/Framer%20MCP/winter26-clone/assets/hero-char-left.png) |
| **`[IMG-HERO-CHAR-R]`** | Nhân vật Hiền triết cầm túi hồng + sneaker trắng (tách nền) | `RenaissanceHeroStage.tsx` (`cRgLcDcvY`) | `Right Character` | [hero-char-right.png](file:///d:/Framer%20MCP/winter26-clone/assets/hero-char-right.png) |
| **`[IMG-HERO-SKATE-OLD]`** | Ván trượt caro hồng-kem góc nghiêng ban đầu tại Hero 0% | `RenaissanceHeroStage.tsx` (`cRgLcDcvY`) | `Skate (Hero 0%)` | [hero-prop-skateboard.png](file:///d:/Framer%20MCP/winter26-clone/assets/hero-prop-skateboard.png) |
| **`[IMG-HERO-SKATE]`** | Ván trượt đen griptape 2 đầu cong lên + 4 bánh xe trắng (nằm dưới chân Adam cách nhẹ khi cuộn) | `RenaissanceHeroStage.tsx` (`cRgLcDcvY`) | `Skate (Morph)` | [hero-prop-skateboard-white.png](file:///d:/Framer%20MCP/winter26-clone/assets/hero-prop-skateboard-white.png) |
| **`[IMG-HERO-CHAR-L-EDGE]`** | Nét khắc phấn trắng (chalk contour) của nhân vật Adam khi tan vào vũ trụ | `RenaissanceHeroStage.tsx` (`cRgLcDcvY`) | `Left Chalk Edge` | [hero-char-left-contour.png](file:///d:/Framer%20MCP/winter26-clone/assets/hero-char-left-contour.png) |
| **`[IMG-HERO-CHAR-R-EDGE]`** | Nét khắc phấn trắng (chalk contour) của nhân vật Hiền triết khi tan vào vũ trụ | `RenaissanceHeroStage.tsx` (`cRgLcDcvY`) | `Right Chalk Edge` | [hero-char-right-contour.png](file:///d:/Framer%20MCP/winter26-clone/assets/hero-char-right-contour.png) |
| **`[IMG-HERO-FG-BLOSSOMS]`** | Cành hoa hạnh nhân & cây bách tiền cảnh 2 góc (tách nền PNG) | `RenaissanceHeroStage.tsx` (`cRgLcDcvY`) | `FG Blossoms` | [hero-fg-blossoms.png](file:///d:/Framer%20MCP/winter26-clone/assets/hero-fg-blossoms.png) |
| **`[IMG-SIDEKICK-COSMOS]`** | Nền bầu trời sao đêm & vòng cung thiên văn (Block 2) | `SidekickStage.tsx` (`vpo18MZO7`) | `Cosmos 2D Art` | [sidekick-cosmos-scene.jpg](file:///d:/Framer%20MCP/winter26-clone/assets/sidekick-cosmos-scene.jpg) |
| **`[IMG-SIDEKICK-SCHOLAR]`** | Nhân vật học giả mặt nạ tím tách nền PNG cho quỹ đạo trước/sau | `SidekickStage.tsx` (`vpo18MZO7`) | `Scholar Cutout` | [sidekick-scholar-cutout.png](file:///d:/Framer%20MCP/winter26-clone/assets/sidekick-scholar-cutout.png) |
| **`[IMG-OIL-SILK]`** | Nền vải lụa sơn dầu Phục Hưng lót sau các thẻ UI trắng | `SidekickEditorialAndSkills.tsx`, `OnlineInteractiveAndTinker.tsx`, `RetailScrollytellingStage.tsx` | `Oil Silk BG` | [oil-silk-texture.jpg](file:///d:/Framer%20MCP/winter26-clone/assets/oil-silk-texture.jpg) |
| **`[IMG-CAROUSEL-1..5]`** | 5 thẻ prompt trong Carousel ngang Sidekick | `SidekickEditorialAndSkills.tsx` (`cvV_M52Ck`) | `CAROUSEL_ITEMS` | Trong component |
| **`[IMG-AGENTIC-BG]`** | Tranh gốc nguyên vẹn vòm đá chiaroscuro + chú mèo mướp + sách catalog (Block 3) | `AgenticStage.tsx` (`sq0pgJuFC`) | `Arcade 2D Art` | [agentic-arcade-cat.jpg](file:///d:/Framer%20MCP/winter26-clone/assets/agentic-arcade-cat.jpg) |
| **`[IMG-ONLINE-BG]`** | Tranh gốc nguyên vẹn nhân vật áo choàng nhung đỏ + lưới wireframe vàng trên bầu trời Tuscan (Block 4) | `OnlineOpenerStage.tsx` (`v6KckgtSG`) | `Online 2D Art` | [online-crimson-scene.jpg](file:///d:/Framer%20MCP/winter26-clone/assets/online-crimson-scene.jpg) |
| **`[IMG-RETAIL-BG]`** | Phòng trưng bày damask xanh cổ vịt + 3 ván trượt 7 lớp maple đóng khung đúng chiều cong lên + POS stand (Block 5) | `RetailScrollytellingStage.tsx` (`AcHbEQMgm`) | `Gallery 2D Art` | [retail-gallery-pos-v2.jpg](file:///d:/Framer%20MCP/winter26-clone/assets/retail-gallery-pos-v2.jpg) |
| **`[IMG-MARKETING-BG]`** | Tranh gốc nguyên vẹn hồ núi Phục Hưng hoàng hôn + biển `"MVSE"` (người trượt ván bay) + 3 chú dê (Chương V) | `MarketingStage.tsx` (`i6vyfKhdU`) | `Lake 2D Art` | [marketing-billboard-v2.jpg](file:///d:/Framer%20MCP/winter26-clone/assets/marketing-billboard-v2.jpg) |
| **`[IMG-CHECKOUT-BG]`** | Hành lang cột cẩm thạch hướng hồ hoàng hôn + nến & lăng kính *(tạm giữ do model vẽ ảnh chạm quota 429 — dễ đổi sau qua Tag này)* (Chương VI) | `CheckoutStage.tsx` (`gu_vXzIle`) | `Colonnade 2D Art` | [checkout-colonnade-scene.jpg](file:///d:/Framer%20MCP/winter26-clone/assets/checkout-colonnade-scene.jpg) |
| **`[IMG-COSMOS-OPS-BG]`** | Tranh gốc nguyên vẹn vũ trụ sao đêm obsidian + quả địa cầu thiên văn đồng cổ trên lan can đá (Chương VII) | `OperationsStage.tsx` (`wVZOhLTWG`) | `Cosmos 2D Art` | [cosmos-ops-scene.jpg](file:///d:/Framer%20MCP/winter26-clone/assets/cosmos-ops-scene.jpg) |
| **`[IMG-SHOP-APP-BG]`** | Tranh gốc nguyên vẹn thanh niên tóc vàng kiểu Botticelli đội mũ tím Shop + điện thoại tím đứng cạnh ngựa trắng (Chương VIII) | `ShopAppStage.tsx` (`xsP4dVCEn`) | `Cosmos 2D Art` | [shop-app-portrait-v2.jpg](file:///d:/Framer%20MCP/winter26-clone/assets/shop-app-portrait-v2.jpg) |
| **`[IMG-B2B-BG]`** | Tranh gốc nguyên vẹn 2 thanh niên Phục Hưng nhìn nghiêng cùng cầm chung laptop bạc trong sân cột đá ánh trăng (Chương IX) | `B2BStage.tsx` (`Gz946ibRo`) | `Study 2D Art` | [b2b-courtyard-v2.jpg](file:///d:/Framer%20MCP/winter26-clone/assets/b2b-courtyard-v2.jpg) |
| **`[IMG-FINANCE-BG]`** | Tranh gốc nguyên vẹn quý cô Phục Hưng váy gấm hồng-vàng cầm iPhone thẻ Balance xanh bạc hà trên nền đêm & tán lá cổ điển (Chương X) | `FinanceStage.tsx` (`jFdNvWbwt`) | `Ledger 2D Art` | [finance-portrait-v2.jpg](file:///d:/Framer%20MCP/winter26-clone/assets/finance-portrait-v2.jpg) |
| **`[IMG-SHIPPING-BG]`** | Hoàng hôn xanh olive trên tháp mái vòm Ý + chìa khóa vàng phát sáng *(tranh báo săn chở hộp cam sẽ swap sau khi quota reset)* (Chương XI) | `ShippingStage.tsx` (`o59wAinWK`) | `Twilight Key Art` | [shipping-twilight-key.jpg](file:///d:/Framer%20MCP/winter26-clone/assets/shipping-twilight-key.jpg) |
| **`[IMG-DEV-SKETCH]`** | Nền giấy cổ bản vẽ bánh răng Da Vinci sạch cho chương sáng toàn phần (Chương XII) | `DeveloperStage.tsx` (`T2NiJjN8j`) | `Da Vinci Sketch` | [developer-sketch-bg.jpg](file:///d:/Framer%20MCP/winter26-clone/assets/developer-sketch-bg.jpg) |
| **`[IMG-DEV-YOUTH]`** | Phác thảo chân dung thanh niên đeo tai nghe chụp tai giơ ngón trỏ tách nền WebP hòa trộn `multiply` 2.5D (Chương XII) | `DeveloperStage.tsx` (`T2NiJjN8j`) | Cutout layer | [dev-youth-cutout.webp](file:///d:/Framer%20MCP/winter26-clone/assets/layers25d/dev-youth-cutout.webp) |

---

## 2. Danh Sách Tag Hiệu Ứng (`[FX-*]`)

| Mã Tag | Mô tả hiệu ứng | Component Framer | Cách chỉnh nhanh |
| :--- | :--- | :--- | :--- |
| **`[FX-INTRO-CURTAIN]`** | Màn mở đầu web đen tuyền vẽ vòng Vitruvian + khung Da Vinci `340×464` → lộ tranh Hero (kèm nút `Replay Intro ↻`) | `RenaissanceHeroStage.tsx` (`cRgLcDcvY`) | Bật/tắt `Intro Curtain` |
| **`[FX-PAPER-BURN-DISSOLVE]`** | Hiệu ứng đốt giấy hữu cơ thật ánh sáng trắng thuần khiết (`#FFFFFF` + viền bạc sáng) bùng từ khoảng hở giữa 2 ngón tay, không đốm tròn hay sao | `RenaissanceHeroStage.tsx` (`cRgLcDcvY`) | Chọn `Canvas View` để soi tĩnh từng pha |
| **`[FX-CHALK-CONTOUR]`** | Hai nhân vật Hero chuyển thành nét khắc phấn trắng dịu nhẹ (đã giảm 60% opacity xuống `0.37`) hai bên rìa khi Sidekick lộ diện | `RenaissanceHeroStage.tsx` (`cRgLcDcvY`) | Tự chạy ở pha `62%–90%` |
| **`[FX-STARMAP-TWINKLE]`** | Bản đồ sao thiên văn (Cassiopeia, Orion, Cygnus) xoay chậm + Canvas 155 ngôi sao nhấp nháy & sao băng | `RenaissanceHeroStage.tsx` (`cRgLcDcvY`) | Tự chạy trong Chương I |
| **`[FX-SCHOLAR-ZOOM-SETTLE]`** | Nhân vật Chương I (+10%) xuất hiện phóng to (`1.48x`) ngay giữa vòng lửa rồi thu nhỏ dần về kích thước gốc (`1.0x`) | `RenaissanceHeroStage.tsx` (`cRgLcDcvY`) | Tự đồng bộ theo tiến trình cuộn |
| **`[FX-COSMOS-ORBIT]`** | Vòng thiên văn vàng xoay quanh quả cầu armillary + thở nền vũ trụ | `SidekickStage.tsx` (`vpo18MZO7`) | Bật/tắt `2.5D Motion` |
| **`[FX-PULSE-FAN]`** | 3 thẻ Sidekick Pulse lơ lửng & xòe quạt khi rê chuột | `SidekickStage.tsx` (`vpo18MZO7`) | Sửa mảng `PULSE_CARDS` |
| **`[FX-TORN-PAPER]`** | **Chỉ giữ ở Chương I–III** (đã xóa toàn bộ ở Chương IV–XII): mép giấy xé hữu cơ phát sáng trắng kèm đốm sáng li ti chạy 100% theo cuộn chuột (đứng yên hoàn toàn khi dừng cuộn) | `OrganicTornEdge.tsx` trên `JBw0c7vWJ`/`SidekickEditorialAndSkills.tsx` (Chương I–II) và `OnlineInteractiveAndTinker.tsx` (Chương III) | Chỉnh `edgeHeight`, `seed`, `enableMotion` |
| **`[FX-SNAP-CAROUSEL]`** | Thanh trượt ngang bắt điểm (`scroll-snap`) 5 thẻ tạo app | `SidekickEditorialAndSkills.tsx` | Sửa `CAROUSEL_ITEMS` |
| **`[FX-SKILLS-CONSTELLATION]`** | Chòm sao 15 nút kỹ năng nối dây `#D7D7CF` sáng lên theo hover/click | `SidekickEditorialAndSkills.tsx` | Sửa `SKILLS_NODES` & `SKILL_EDGES` |
| **`[FX-COMPACT-DIR]`** | Danh mục tính năng 2 cột gọn nhẹ | `SidekickEditorialAndSkills.tsx` | Sửa `DIRECTORY_ITEMS` |
| **`[FX-AGENTIC-GLOW]`** | Ánh sáng nến & sách catalog phát quang nhịp nhàng bên cạnh chú mèo | `AgenticStage.tsx` (`sq0pgJuFC`) | Chỉnh gradient & duration |
| **`[FX-AGENTIC-BOOK-FLIP]`** | Hiệu ứng lật trang 2D (`rotateY`) cuốn sách Catalog Folio tự động & khi click | `AgenticStage.tsx` (`sq0pgJuFC`) | Sửa mảng `BOOK_PAGES` |
| **`[FX-AGENTIC-STREAM]`** | Hiệu ứng AI chat gõ chữ streaming trực tiếp kèm con trỏ hồng neon | `AgenticStage.tsx` (`sq0pgJuFC`) | Sửa `STREAM_REPLY` |
| **`[FX-INLINE-TOOLTIP]`** | Tooltip nổi khi hover/bấm vào `"AI chats"` | `AgenticStage.tsx` (`sq0pgJuFC`) | Sửa nội dung popover |
| **`[FX-ONLINE-PARALLAX]`** | Parallax 2.5D cảnh bầu trời & áo choàng nhung đỏ | `OnlineOpenerStage.tsx` (`v6KckgtSG`) | Bật/tắt `2.5D Motion` |
| **`[FX-ROLLOUTS-TIMELINE]`** | Thanh chia lưu lượng Rollouts & tỷ lệ chuyển đổi tương tác | `OnlineInteractiveAndTinker.tsx` (`xjWzzAcao`) | Sửa mảng `ROLLOUT_STAGES` |
| **`[FX-BENTO-6-3-3]`** | Lưới thẻ bất đối xứng 6+3+3 (SimGym, Theme blocks, Instant media) | `OnlineInteractiveAndTinker.tsx` (`xjWzzAcao`) | Chỉnh nội dung thẻ |
| **`[FX-TINKER-SPOTLIGHT]`** | Khối tối full-width *Introducing Tinker* | `OnlineInteractiveAndTinker.tsx` (`xjWzzAcao`) | Đổi màu nền/CTA |
| **`[FX-RETAIL-SCROLLYTELLING]`** | 3 bước tương tác phần cứng Shopify POS Hub | `RetailScrollytellingStage.tsx` (`AcHbEQMgm`) | Sửa mảng `POS_STEPS` |
| **`[FX-POS-SCHEMATIC]`** | Sơ đồ phần cứng 2D tương tác đổi highlight theo bước | `RetailScrollytellingStage.tsx` (`AcHbEQMgm`) | Sửa SVG `POS HUB SCHEMATIC` |
| **`[FX-SCROLL-THEME-NAV]`** | Top Navbar tự đảo màu sáng/tối theo toàn bộ các dải `[data-nav-theme]` xuyên suốt 12 chương | `TopNavbar.tsx` (`Tlr2rRyAc`) | Tự động theo DOM |
| **`[FX-DOCKING-RAIL]`** | Sidebar trái 20% tự neo sau Hero, highlight + đường chấm nối chính xác từ I→XII và đảo màu tự động | `DockingSidebar.tsx` (`RLzdDQwmq`) | Tự động theo DOM `[data-chapter-id]` |
| **`[FX-MARKETING-PARALLAX]`** | Parallax 2.5D cảnh núi hồ hoàng hôn & lưới tọa độ Chương V | `MarketingStage.tsx` (`i6vyfKhdU`) | Bật/tắt `2.5D Motion` |
| **`[FX-PRODUCT-NETWORK]`** | Bảng tương tác Shopify Product Network đổi kênh & ROAS trực tiếp | `MarketingStage.tsx` (`i6vyfKhdU`) | Sửa mảng `NETWORK_CHANNELS` |
| **`[FX-CHECKOUT-EXPRESS]`** | Thẻ tương tác Shop Pay Passkey / Split-Shipping / Duties Included | `CheckoutStage.tsx` (`gu_vXzIle`) | Sửa mảng `CHECKOUT_MODES` |
| **`[FX-OPS-COSMOS]`** | Nền vũ trụ sao đêm + bảng trigger tương tác Shopify Flow | `OperationsStage.tsx` (`wVZOhLTWG`) | Sửa mảng `FLOW_TRIGGERS` |
| **`[FX-SHOP-MINIS]`** | Bộ chuyển đổi tương tác Shop Minis / Shop Cash Drops / Live Order Map | `ShopAppStage.tsx` (`xsP4dVCEn`) | Sửa mảng `SHOP_MINIS` |
| **`[FX-B2B-CATALOG]`** | Bộ chuyển đổi chiết khấu & điều khoản thanh toán sỉ B2B (Net 30/60) | `B2BStage.tsx` (`Gz946ibRo`) | Sửa mảng `B2B_TIERS` |
| **`[FX-FINANCE-PULSE]`** | Bảng số dư Treasury / Inventory Reserve / Capital Line + lưới Bento 6+3+3 | `FinanceStage.tsx` (`jFdNvWbwt`) | Sửa mảng `FINANCE_ACCOUNTS` |
| **`[FX-SHIPPING-GOLDEN-KEY]`** | Quầng hào quang vàng thở nhịp quanh chiếc chìa khóa vàng lơ lửng | `ShippingStage.tsx` (`o59wAinWK`) | Bật/tắt `2.5D Motion` |
| **`[FX-SHIPPING-LABEL]`** | Thẻ vận đơn FedEx/DHL mã vạch & bộ chọn hộp thông minh tính cước trực tiếp | `ShippingStage.tsx` (`o59wAinWK`) | Sửa mảng `PACKAGES` |
| **`[FX-DEV-SKETCHBOOK]`** | Mở đầu Chương XII nền sáng toàn phần kiểu sổ phác thảo Da Vinci | `DeveloperStage.tsx` (`T2NiJjN8j`) | Đổi `Da Vinci Sketch` |
| **`[FX-AGENTIC-FLOATING-CARDS]`** | 3 thẻ sản phẩm 2D (`MVSE Teal Cap`, `Oxblood Knit`, `Maple Deck`) bay nhấp nhô phía trên gáy sách catalog đang lật | `AgenticStage.tsx` (`sq0pgJuFC`) | Đồng bộ theo `pageIdx` |
| **`[FX-SIMGYM-BOTS]`** | 4 thẻ AI Shopper Phục Hưng (`Niccolò`, `Lucrezia 🎧`, `Ginevra`, `Federico`) trôi nổi trong thẻ SimGym | `OnlineInteractiveAndTinker.tsx` (`xjWzzAcao`) | Sửa mảng persona |
| **`[FX-TINKER-DRAPERY]`** | Nền nét khắc phấn trắng xếp nếp vải kiểu Da Vinci trong khối tối Introducing Tinker | `OnlineInteractiveAndTinker.tsx` (`xjWzzAcao`) | Chỉnh SVG `<path>` |
| **`[FX-RETAIL-DOVES]`** | Đàn chim bồ câu trắng Phục Hưng bay lướt qua phòng trưng bày khi chuyển sang Bước 2–3 của POS Hub | `RetailScrollytellingStage.tsx` (`AcHbEQMgm`) | Tự bật ở `activeStep >= 1` |
| **`[FX-POS-EXPLODED]`** | Sơ đồ phần cứng POS Hub 2D tách lớp (Exploded View) kéo tách mặt đáy & đường gióng ốc khi cuộn Bước 2–3 | `RetailScrollytellingStage.tsx` (`AcHbEQMgm`) | Tự tách theo `activeStep` |
| **`[FX-MARKETING-STARS]`** | Các ngôi sao hoàng hôn nhấp nháy nhẹ phía trên hồ núi & biển quảng cáo `MVSE` | `MarketingStage.tsx` (`i6vyfKhdU`) | Bật/tắt `2.5D Motion` |
| **`[FX-CHECKOUT-BUTTERFLIES]`** | 2 chú bướm xanh cobalt đập cánh bay lơ lửng liên tục trong khung Checkout | `CheckoutStage.tsx` (`gu_vXzIle`) | Bật/tắt `2.5D Motion` |
| **`[FX-OPS-BRASS-GLOW]`** | Hào quang đồng cổ ấm thở nhịp trên tranh gốc nguyên vẹn quả địa cầu thiên văn + parallax GPU ở Chương VII | `OperationsStage.tsx` (`wVZOhLTWG`) | Bật/tắt `2.5D Motion` |
| **`[FX-AGENTIC-LIGHTING]`** | Tia sáng chiaroscuro ấm hắt qua vòm đá & chú mèo + ánh nến lấp lánh trên tranh gốc nguyên vẹn (không đục lỗ) + parallax GPU | `AgenticStage.tsx` (`sq0pgJuFC`) | Bật/tắt `2.5D Motion` |
| **`[FX-ONLINE-WIREFRAME-GLOW]`** | Luồng ánh sáng vàng quét dịu ngang hệ khung kiến trúc wireframe trên bầu trời + parallax GPU trên tranh gốc nguyên vẹn | `OnlineOpenerStage.tsx` (`v6KckgtSG`) | Bật/tắt `2.5D Motion` |
| **`[FX-MARKETING-SPOTLIGHT]`** | Hào quang đèn pha hoàng hôn nhịp thở nhẹ trên biển quảng cáo `"MVSE"` kết hợp sao nhấp nháy & parallax GPU | `MarketingStage.tsx` (`i6vyfKhdU`) | Bật/tắt `2.5D Motion` |
| **`[FX-SHOP-PHONE-GLOW]`** | Ánh sáng tím đặc trưng của màn hình Shop app hắt dịu lên khuôn mặt & tay nhân vật trên tranh gốc nguyên vẹn | `ShopAppStage.tsx` (`xsP4dVCEn`) | Bật/tắt `2.5D Motion` |
| **`[FX-B2B-SCREEN-GLOW]`** | Ánh sáng xanh bạc từ màn hình laptop thở nhịp giữa 2 nhân vật đối diện trong sân cột đá ánh trăng | `B2BStage.tsx` (`Gz946ibRo`) | Bật/tắt `2.5D Motion` |
| **`[FX-FINANCE-SCREEN-GLOW]`** | Ánh sáng xanh bạc hà màn hình Shopify Balance thở nhịp hắt dịu lên tay & váy quý cô trên tranh gốc nguyên vẹn + 9 đồng xu vàng xoay lật 3D (`[FX-FINANCE-COINS]`) | `FinanceStage.tsx` (`jFdNvWbwt`) | Bật/tắt `2.5D Motion` |
| **`[FX-DEV-YOUTH-MOTION]`** | Phác thảo thanh niên đeo tai nghe tách nền 2.5D hòa trộn `multiply` trôi nhẹ trên bản vẽ bánh răng Da Vinci xoay chậm | `DeveloperStage.tsx` (`T2NiJjN8j`) | Bật/tắt `2.5D Motion` |
| **`[FX-FINANCE-COINS]`** | 9 đồng xu vàng cổ xoay lật 3D-CSS (`rotateY`) bay vòng cung trên tay & đầu nhân vật Finance | `FinanceStage.tsx` (`jFdNvWbwt`) | Bật/tắt `2.5D Motion` |
| **`[FX-DEV-MOTES]`** | Các hạt sáng trắng lơ lửng trôi chậm trên nền phác thảo phấn đỏ Da Vinci | `DeveloperStage.tsx` (`T2NiJjN8j`) | Chỉnh mảng hạt sáng |
| **`[FX-DEV-MCP-SPOTLIGHT]`** | Khối tối tràn viền *Build with full MCP support* kèm console gọi tool MCP tương tác | `DeveloperStage.tsx` (`T2NiJjN8j`) | Sửa mảng `MCP_TOOLS` |

---

## 3. Tối Ưu Hiệu Năng 60fps Trên Framer (Hướng C — Giai Đoạn 1)

- **Giảm 13 Canvas mép giấy xé:** Xóa toàn bộ `OrganicTornEdge` từ Chương IV (`Retail`) đến Chương XII (`Developer`), thay bằng đường cắt giấy `#F7F7EE` phẳng sạch, sắc nét.
- **Tạm dừng toàn bộ hiệu ứng ngoài màn hình (`useInViewport.tsx` + off-screen guard trên `RenaissanceHeroStage.tsx`):** Tự động dừng 2 Canvas bụi/sao của Hero, vòng lặp gõ chữ AI, và toàn bộ animation Framer Motion của các chương đang khuất tầm nhìn.
- **Parallax không gây re-render React:** Chuyển toàn bộ mouse parallax từ `useState` sang thao tác `ref.current.style.transform = translate3d(...)` trực tiếp lên GPU.
- **Loại bỏ `backdropFilter: blur(...)` nặng khi cuộn** và gom sự kiện cuộn `TopNavbar` / `DockingSidebar` qua `requestAnimationFrame` throttle + `loading="lazy"` + định dạng WebP siêu nhẹ (`16–111 KB`).
