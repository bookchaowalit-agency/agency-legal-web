export const site = {
  "number": 8,
  "slug": "legal",
  "name": "Legal",
  "thaiName": "กฎหมาย",
  "buyer": "ผู้ก่อตั้ง กรรมการ และผู้บริหารที่มีความเสี่ยงทางกฎหมาย",
  "promise": "รู้ว่าเรื่องกฎหมายไหนใครต้องดูแล และข้อไหนต้องถามทนาย",
  "problem": "ดีลหรือระบบหนึ่งมีสิทธิ หน้าที่ และความรับผิดหลายข้อ แต่ไม่รู้ว่าใครต้องดูแลข้อไหน",
  "offer": "แผนผังเรื่องกฎหมายและผู้ดูแล",
  "offerDetail": "แยกว่าเรื่องไหนทีมคุณเตรียมข้อมูลเองได้ และเรื่องไหนต้องส่งให้ผู้มีใบอนุญาต",
  "fit": "ยังเป็นแผนในอนาคต เราไม่ใช่สำนักงานกฎหมาย และไม่ให้คำแนะนำทางกฎหมาย",
  "cta": "ดูว่าวางแผนทำอะไรไว้",
  "scope": [
    "Corporate",
    "Disputes",
    "Regulatory",
    "IP coordination"
  ],
  // Thai wording for the pages. `scope` stays ASCII: the social card font has no Thai glyphs.
  "scopeLabels": [
    "กฎหมายบริษัท",
    "ข้อพิพาท",
    "กฎระเบียบและการกำกับดูแล",
    "ประสานงานด้าน IP"
  ],
  "asset": "ใบอนุญาตวิชาชีพ ความไว้วางใจ และความสามารถด้านงานกฎหมาย",
  "stage": "P3",
  "status": "locked",
  "design": {
    "projectName": "solo-agency-legal",
    "productionUrl": "https://solo-agency-legal.vercel.app",
    "archetype": "chambers",
    "motif": "chambers",
    "world": "Chambers folio and redline",
    "material": "parchment / burgundy / redline",
    "thesis": "ให้ทุกเรื่องมีคนดูแล และเห็นชัดว่าเรื่องไหนต้องใช้ผู้มีใบอนุญาต",
    "artifactCaption": "เป็นแผนผังขอบเขตงานเท่านั้น ไม่ใช่สำนักงานกฎหมายและไม่ใช่คำแนะนำทางกฎหมาย",
    "colors": {
      "bg": "#f2e9dc",
      "ink": "#3b1d29",
      "muted": "#715964",
      "line": "#cbb6ad",
      "panel": "#e5d5ca",
      "accent": "#a73348",
      "inverse": "#3b1d29",
      "inverseInk": "#f7efe4"
    }
  }
} as const;
