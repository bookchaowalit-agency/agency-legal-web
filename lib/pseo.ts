export type PseoService = Readonly<{
  kind: 'service';
  slug: string;
  name: string;
  title: string;
  description: string;
  intent: string;
  buyer: string;
  context: string;
  workflow: readonly string[];
  deliverables: readonly string[];
  evidence: readonly string[];
  readiness: string;
  agencySlug: string;
  agencyName: string;
  agencyThaiName: string;
  agencyStatus: 'incubating' | 'target' | 'locked';
  agencyStage: string;
}>;

export const pseoService: PseoService = {
  "kind": "service",
  "slug": "legal-capability-map",
  "name": "แผนผังเรื่องกฎหมายและผู้ดูแล",
  "title": "แผนผังเรื่องกฎหมาย ว่าข้อไหนต้องถามทนาย",
  "description": "แยกว่าเรื่องไหนทีมคุณเตรียมข้อมูลเองได้ และเรื่องไหนต้องส่งให้ผู้มีใบอนุญาต",
  "intent": "อยากรู้ว่าประเด็นสิทธิ หน้าที่ และความเสี่ยงข้อไหนต้องส่งให้ทนายหรือผู้ประกอบวิชาชีพ",
  "buyer": "ผู้ก่อตั้ง กรรมการ และผู้บริหารที่มีความเสี่ยงทางกฎหมาย",
  "context": "เป็นแผนบริการจัดขอบเขตงาน ยังไม่เปิดรับงาน ไม่ใช่สำนักงานกฎหมายและไม่ให้คำแนะนำทางกฎหมาย",
  "workflow": [
    "รวบรวมประเด็น และถามว่าใช้กฎหมายของประเทศไหน",
    "แยกข้อเท็จจริงในการทำงานออกจากการตีความกฎหมาย",
    "กำหนดว่าเรื่องไหนส่งให้พันธมิตร และต้องเตรียมหลักฐานอะไร",
    "จดบันทึกไว้ใช้คุยกับผู้มีใบอนุญาต"
  ],
  "deliverables": [
    "ขอบเขตประเด็นกฎหมาย",
    "รายการข้อเท็จจริงและหลักฐานที่ต้องเตรียม",
    "สรุปเรื่องสำหรับส่งต่อให้ผู้เชี่ยวชาญ",
    "ทะเบียนการตัดสินใจและเรื่องที่ต้องตาม"
  ],
  "evidence": [
    "ไม่ให้คำแนะนำทางกฎหมาย และไม่อ้างเอกสิทธิ์ความลับระหว่างทนายกับลูกความ",
    "ไม่อ้างใบอนุญาตหรือความสัมพันธ์กับสำนักงานใด",
    "ไม่รับข้อมูลคดีหรือเอกสารลับผ่านเว็บนี้"
  ],
  "readiness": "จะเปิดรับงานเมื่อมีหัวหน้างานกฎหมายที่มีคุณสมบัติ ระบุเขตอำนาจกฎหมาย ตรวจผลประโยชน์ทับซ้อนได้ และมีพันธมิตรรับช่วงต่อ",
  "agencySlug": "legal",
  "agencyName": "Legal",
  "agencyThaiName": "กฎหมาย",
  "agencyStatus": "locked",
  "agencyStage": "P3"
};
