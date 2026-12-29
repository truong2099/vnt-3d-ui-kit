<div align="center">
  <h1>✨ VNT 3D UI Kit</h1>
  <p><strong>Zero-Dependency 3D Tilt Cards, Cylindrical Orbit Carousel &amp; Spring Sliding Pill Tabs</strong></p>
  <p>
    <img src="https://img.shields.io/badge/Vanilla_JS-ESM-f59e0b?style=for-the-badge&logo=javascript&logoColor=000000" alt="Vanilla JS ESM" />
    <img src="https://img.shields.io/badge/Dependencies-Zero-10b981?style=for-the-badge" alt="Zero Deps" />
    <img src="https://img.shields.io/badge/Pointer_Gated-Desktop_Mouse_Only-2563eb?style=for-the-badge" alt="Pointer Gated" />
    <img src="https://img.shields.io/badge/License-MIT-0f172a?style=for-the-badge" alt="MIT" />
  </p>
</div>

---

Bộ thư viện hiệu ứng giao diện **3D & Micro-Interactions siêu nhẹ** (thuần JavaScript ESM + CSS, không phụ thuộc framework), chiết xuất từ hệ thống [ngoctruong.cv](https://ngoctruong.cv/) và [ngoctruong.cv/hub](https://ngoctruong.cv/hub).

## ✨ Thành phần bao gồm

1. **`bindTiltCards(selector, options)`** (`src/tilt-card.js`)
   - Hiệu ứng nghiêng 3D mượt bằng nội suy lò xo `requestAnimationFrame` + vệt sáng specular theo con trỏ chuột (`--vnt-mx`, `--vnt-my`).
   - Tự động chỉ kích hoạt trên thiết bị có chuột chuẩn (`(hover: hover) and (pointer: fine)`) và tôn trọng `prefers-reduced-motion: reduce`.
2. **`createPillGlide(container, options)`** (`src/pill-glide.js`)
   - Thanh nền trượt mượt theo tab đang chọn cho bộ lọc / segmented control, tự tính lại vị trí khi cửa sổ đổi kích thước (`ResizeObserver`).
3. **`createOrbitCarousel(stageEl, viewportEl, options)`** (`src/orbit-carousel.js`)
   - Vòng xoay thẻ 3D dạng trụ (`rotateY` + `translateZ`) hỗ trợ kéo chuột/chạm xoay tự do, bước Trước/Tiếp và bật/tắt tự xoay.

## 🚀 Sử dụng nhanh

```html
<link rel="stylesheet" href="./src/vnt-3d.css" />

<script type="module">
  import { bindTiltCards, createPillGlide, createOrbitCarousel } from './src/index.js';

  // 1. Kích hoạt nghiêng 3D lò xo (chỉ chạy trên máy tính có chuột)
  bindTiltCards('.vnt-tilt-card', { maxRotateX: 8, maxRotateY: 10, scale: 1.02 });

  // 2. Kích hoạt thanh trượt mượt cho nhóm tab lọc
  const glide = createPillGlide(document.querySelector('#demo-tabs'));
  document.querySelector('#demo-tabs').addEventListener('click', (e) => {
    const btn = e.target.closest('[role="tab"]');
    if (!btn) return;
    document.querySelectorAll('#demo-tabs [role="tab"]').forEach((b) =>
      b.classList.toggle('is-active', b === btn)
    );
    glide.sync();
  });
</script>
```

## 🧪 Chạy Demo tại máy

```bash
git clone https://github.com/truong2099/vnt-3d-ui-kit.git
cd vnt-3d-ui-kit
npm run check
npx serve .
# Mở http://localhost:3000/demo/
```

## 📁 Cấu trúc mã nguồn

```text
vnt-3d-ui-kit/
├── demo/
│   └── index.html           # Trang playground tương tác cả 3 hiệu ứng
├── src/
│   ├── index.js             # Barrel exports
│   ├── orbit-carousel.js    # Quỹ đạo 3D kéo xoay & tự động xoay
│   ├── pill-glide.js        # Thanh tab trượt mượt theo active item
│   ├── tilt-card.js         # Thẻ nghiêng 3D vật lý lò xo (desktop-gated)
│   └── vnt-3d.css           # Stylesheet & Light/Dark variables
├── package.json
├── LICENSE
└── README.md
```

## 👤 Tác giả

Được phát triển bởi **Vũ Ngọc Trường** — [ngoctruong.cv](https://ngoctruong.cv/) · [3D Hub](https://ngoctruong.cv/hub) · [@truong2099](https://github.com/truong2099).

Phát hành theo giấy phép **MIT License**.
