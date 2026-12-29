# Legal — Chambers folio and redline

## Visual authority

เว็บนี้เป็น public showcase แบบ static สำหรับ Legal และใช้ visual world เฉพาะของ vertical นี้: parchment / burgundy / redline

## First viewport

หน้าแรกเริ่มด้วย promise ที่อธิบายการตัดสินใจที่ช่วยได้ ต่อด้วย thesis, working artifact, buyer/offer/status signal และ CTA ไปยัง scope ที่มีจริง

## Signature artifact

เป็นแผนผังขอบเขตงานเท่านั้น ไม่ใช่สำนักงานกฎหมายและไม่ใช่คำแนะนำทางกฎหมาย

Artifact ใช้ geometry ที่อธิบายภาษาของ vertical นี้และทำหน้าที่เป็น evidence loom: buyer → problem → offer → readiness

## Boundaries

สถานะ commercial คือ locked / P3; URL นี้เป็น showcase เท่านั้น ไม่ใช่หลักฐานว่ามีลูกค้า agency, ไม่รับข้อมูลลูกค้า, ไม่ใช่คำแนะนำ regulated และไม่เปลี่ยนงาน freelance/client เดิมให้เป็น agency traction

## Quality floor

ใช้ design floor 1.0.0 ตาม [ADR-0007](https://github.com/bookchaowalit/architecture-docs/blob/main/docs/architecture/decisions/ADR-0007-central-design-floor-and-tokens.md) (WCAG 2.2 AA): Noto Sans Thai/Noto Serif Thai, ข้อความไทยไม่ใช้ letter-spacing ติดลบ, line-height ของ body ไทย ≥ 1.6 และ heading ≥ 1.3, visible focus, skip link, target ≥ 24px, ไม่มี horizontal scroll ที่ 320/375/390/768/1440 และ reduced-motion ตรวจด้วย `design-floor.json` + `check.mjs` ส่วนแถวที่ต้องตรวจด้วยคนต้อง sign off ใน ux-review

Content policy ยังอยู่ที่นี่ ไม่ได้อยู่ใน floor: ห้ามเติม client claims, testimonials, pricing, credentials, lead form หรือ backend โดยไม่มี approval และ evidence

## Tokens

Vendored `app/design-floor/tokens.css` (header `css-vars` 1.0.0, แก้ไม่ได้) ค่าของ visual world นี้อยู่ใน `app/app-theme.css`:

| Token | ค่า | หมายเหตุ |
|---|---|---|
| `--color-bg` | `#f2e9dc` | พื้นหลัง (`--bg`) |
| `--color-surface` | `#e5d5ca` | panel (`--panel`) |
| `--color-fg` | `#3b1d29` | ตัวอักษรหลัก (`--ink`) 12.53:1 บนพื้นหลัง |
| `--color-fg-muted` | `#6d5660` | ตัวอักษรรอง (`--muted`) 5.54:1 บนพื้นหลัง, 4.67:1 บน panel |
| `--color-accent` | `#a73348` | สีเน้น (`--accent`) |
| `--color-accent-fg` | `#f7efe4` | ตัวอักษรบนพื้นสีเน้น 5.74:1 (ยังไม่มีหน้าไหนใช้) |
| `--color-border` | `#cbb6ad` | เส้น (`--line`) |
| `--color-focus` | `#3b1d29` | focus ring ใช้ `--ink` ตาม ux-floor.css, 12.53:1 บนพื้นหลัง (เกณฑ์ ≥ 3:1) |
| `--font-sans` / `--font-serif` | Noto Sans Thai / Noto Serif Thai ผ่าน `next/font/local` | |
| `--font-mono` | SFMono / Consolas / Liberation Mono / monospace ของระบบ แล้วต่อด้วย Noto Sans Thai | ตัวไทยในป้าย mono ใช้ Noto เมื่อ monospace ของระบบไม่มีตัวไทย ซึ่งเป็นกรณีปกติ |

Dark mode: ไม่มี (visual world นี้มีธีมเดียว) Waivers: ไม่มี

## Page structure

หน้าแรกเป็น legal folio: เอกสารแผ่นเดียวกลางจอบนพื้น parchment มีเส้นขอบคู่แบบแฟ้ม ตราประทับ (artifact) อยู่บนสุด แล้วไล่เป็นข้อ ๆ แบบสัญญา

- หัวกระดาษ: แบรนด์และเมนูอยู่กลาง บรรทัด running head "FOLIO 08 / หน้า 1"
- ตราประทับ → promise (h1) → thesis → CTA, สถานะ, fit และลิงก์ service page จัดกลาง ปิดด้วยเส้นคู่สีแดง
- buyer / offer / สถานะ เป็นรายการ "คู่กรณีและเรื่อง" (dl)
- ทุก section เป็นข้อ (ข้อ 1 โจทย์, ข้อ 2 ขอบเขต, ข้อ 3 ขั้นตอนทำงาน, ข้อ 4 สถานะ) โดยเลขข้อและป้ายอยู่ที่ margin ซ้ายพร้อมเส้น redline; มือถือย้ายป้ายขึ้นไปเหนือข้อ
- offer: offerDetail แล้วข้อย่อย 2.1 ขอบเขตตั้งต้น (scope เป็น (ก) (ข) (ค) (ง)), 2.2 สิ่งที่จะได้, 2.3 สิ่งที่เรายังไม่อ้าง
- readiness เป็นข้อสุดท้าย กล่องเส้น redline แทนการ์ดทึบ; footer เป็นเส้นลงนาม "ท้ายเอกสาร" แล้วตามด้วยบรรทัด disclaimer และลิงก์

## Identity (รอบ 2, 2026-12-11)

ในสามเว็บที่เคยเป็นกระดาษครีม + serif (governance, investment, legal) legal เป็นเว็บเดียวที่คงครีมและ serif ไว้ เพราะเข้ากับแฟ้มเอกสารกฎหมายที่สุด อีกสองเว็บเปลี่ยนค่าพื้นและตัวอักษรแล้ว ไฟล์ `app/identity.css` และ `components/identity.tsx`

- โลโก้: ตราครั่งขอบหยักประทับ ก มีริบบิ้นสองหาง (SVG) แทนวงกลมเลข
- เมนู: กลางหน้า มีเส้นแดงเลือดหมูบนล่าง คั่นด้วย §; ปุ่มหลัก: กรอบเส้นคู่แบบตราประทับเอกสาร ตัว serif
- หัวข้อ section: "ข้อ n" เป็นแถบดัชนีสีเลือดหมูยื่นเข้าขอบกระดาษ ป้ายรองเป็นตัวเอียง h2 มีเส้นคู่สั้นด้านล่าง
- ภาพหลัก: ตาชั่งชั่งกองข้อสัญญากับตราครั่ง วางบนหนังสือสัญญามีเส้นลายเซ็น พร้อมข้อความ สิทธิ / หน้าที่ / ผู้รับผิดชอบ เดิม (`aria-hidden`)
