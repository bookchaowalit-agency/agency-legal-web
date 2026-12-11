import Link from 'next/link';
import { pseoService } from '@/lib/pseo';
import { LangText } from '@/components/lang-text';
import SiteLinks, { portfolioHref } from '@/components/site-links';
import { type AgencyStatus, readinessCopy } from '@/lib/readiness';
import { site } from '@/lib/site';
import { serviceFlow } from '@/lib/service-flow';
import { FlowDiagram } from '@bookchaowalit/ui-flow-diagram';
import '@bookchaowalit/ui-flow-diagram/styles.css';

function Artifact() {
  const labels = site.scope.slice(0, 4);

  switch (site.design.motif as string) {
    case 'editorial':
      return <div className="artifact artifact-editorial" aria-hidden="true"><span>NO. {String(site.number).padStart(2, '0')} / role scorecard</span><strong>Role scorecard</strong><ol className="editorial-rows"><li>ผลลัพธ์ที่ role ต้องส่ง</li><li>หลักฐานที่ใช้ตัดสินแต่ละข้อ</li><li>ผู้ตัดสินใจและจุดส่งต่อ</li></ol><i /><em>fit / proof / handoff</em></div>;
    case 'terminal':
      return <div className="artifact artifact-terminal" aria-hidden="true"><div className="terminal-top">READINESS_CONSOLE</div>{labels.map((label, index) => <div className="terminal-row" key={label}><span>{String(index + 1).padStart(2, '0')}</span><strong>{label}</strong><i /></div>)}<small>status: inspectable</small></div>;
    case 'blueprint':
      return <div className="artifact artifact-blueprint" aria-hidden="true"><span className="blueprint-axis blueprint-axis-x" /><span className="blueprint-axis blueprint-axis-y" /><span className="blueprint-node node-a" /><span className="blueprint-node node-b" /><span className="blueprint-node node-c" /><span className="blueprint-label label-a">ฐานเดิม</span><span className="blueprint-label label-b">ต้นแบบ</span><span className="blueprint-label label-c">ตรวจรับ</span><strong>ONE WORKFLOW</strong><small>baseline → prototype → acceptance</small></div>;
    case 'boardpaper':
      return <div className="artifact artifact-boardpaper" aria-hidden="true"><div className="boardpaper-head"><strong>CONTROL REGISTER</strong><span>REV / 01</span></div>{labels.map((label, index) => <div className="boardpaper-row" key={label}><span>0{index + 1}</span><strong>{label}</strong><i>owner / evidence</i></div>)}</div>;
    case 'dealroom':
      return <div className="artifact artifact-dealroom" aria-hidden="true"><div className="dealroom-ticker"><strong>FACT</strong><span>ASSUMPTION</span><em>GAP</em></div><div className="dealroom-bars"><i><b>ข้อเท็จจริง</b></i><i><b>สมมติฐาน</b></i><i><b>ช่องว่าง</b></i></div><small>DILIGENCE / TRACEABLE</small></div>;
    case 'fieldmanual':
      return <div className="artifact artifact-fieldmanual" aria-hidden="true"><div className="fieldmanual-stamp">FIELD<br />CHECK</div><div className="fieldmanual-route"><i /><i /><i /><i /></div><strong>ASSET / RISK / ACCEPTANCE</strong><small>HANDOFF MAP — REV A</small></div>;
    case 'labnote':
      return <div className="artifact artifact-labnote" aria-hidden="true"><span className="lab-orbit orbit-one" /><span className="lab-orbit orbit-two" /><span className="lab-node lab-node-a" /><span className="lab-node lab-node-b" /><span className="lab-node lab-node-c" /><strong>TECH → IP → MARKET</strong><small>unknowns remain visible</small></div>;
    case 'chambers':
      return <div className="artifact artifact-chambers" aria-hidden="true"><div className="chambers-seal">ก</div><div className="chambers-rule" /><strong>สิทธิ / หน้าที่ / ผู้รับผิดชอบ</strong><em>RIGHT / DUTY / OWNER</em><small>CAPABILITY FOLIO / FUTURE</small></div>;
    case 'capitalledger':
      return <div className="artifact artifact-capitalledger" aria-hidden="true"><div className="ledger-head"><strong>CAPITAL LEDGER</strong><span>THESIS</span></div>{labels.slice(0, 3).map((label, index) => <div className="ledger-row" key={label}><span>0{index + 1}</span><strong>{label}</strong><i /></div>)}<small>risk / governance / operations</small></div>;
    case 'clinical':
      return <div className="artifact artifact-clinical" aria-hidden="true"><div className="clinical-pulse"><i /><i /><i /><i /><i /></div><strong>SAFETY FIRST / EVIDENCE NEXT</strong><small>qualified review boundary</small></div>;
    case 'architectural':
      return <div className="artifact artifact-architectural" aria-hidden="true"><div className="plan-room room-one">DATA</div><div className="plan-room room-two">ASSET</div><div className="plan-room room-three">OPS</div><div className="plan-door" /><strong>PROPERTY OPERATING PLAN</strong></div>;
    case 'solarfield':
      return <div className="artifact artifact-solarfield" aria-hidden="true"><div className="solar-sun" /><span className="solar-orbit solar-orbit-one" /><span className="solar-orbit solar-orbit-two" /><strong>PROJECT / PERMIT / GRID</strong><small>OPERATING RISK VISIBLE</small></div>;
    case 'missionbrief':
      return <div className="artifact artifact-missionbrief" aria-hidden="true"><div className="mission-stamp">MISSION<br />ASSURANCE</div><div className="mission-grid"><i /><i /><i /><i /><i /><i /></div><strong>AUTHORIZATION BOUNDARY</strong></div>;
    case 'riskmatrix':
      return <div className="artifact artifact-riskmatrix" aria-hidden="true"><div className="risk-cells">{Array.from({ length: 9 }, (_, index) => <i key={index} />)}</div><strong>EXPOSURE / CAPITAL / TRANSFER</strong><small>DATA BEFORE STRUCTURE</small></div>;
    default:
      return null;
  }
}

export default function HomePage() {
  const readiness = readinessCopy(site.status);
  // Widened so the same page compiles for every vertical, whatever its status literal.
  const locked = (site.status as AgencyStatus) === 'locked';
  const servicePath = `/services/${pseoService.slug}`;
  const folio = String(site.number).padStart(2, '0');
  // Thai sub-clause letters for the scope items: (ก) (ข) (ค) (ง).
  const subClause = ['ก', 'ข', 'ค', 'ง', 'จ', 'ฉ'];

  // Legal folio: one centred document, the seal at the top, every section a numbered clause (ข้อ 1, ข้อ 2 …)
  // with its label as a margin note, and readiness as the closing clause above the sign-off.
  return (
    <div className={`site-shell folio-shell archetype-${site.design.archetype}`} data-site={site.slug}>
      <header className="site-header folio-header">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true">{folio}</span>
          <span><strong>{site.name}</strong><small>{site.thaiName}</small></span>
        </a>
        <nav aria-label="เมนูหลัก"><a href="#offer">ขอบเขต</a><a href="#readiness">ความพร้อม</a><Link href={servicePath}>บริการ</Link></nav>
      </header>

      <main id="main-content" className="site-main folio">
        <section id="top" className="hero folio-title">
          <p className="folio-running" aria-hidden="true"><span>FOLIO {folio}</span><span>หน้า 1</span></p>
          <div className="hero-art folio-seal">
            <Artifact />
            <p className="artifact-caption" lang="en">{site.design.artifactCaption}</p>
          </div>
          <div className="hero-copy">
            <h1><LangText text={site.promise} /></h1>
            <p className="hero-thesis"><LangText text={site.design.thesis} /></p>
            <div className="hero-actions">
              <a className="primary-link" href="#offer">{site.cta}<span className="link-mark" aria-hidden="true" /></a>
              {locked ? <span className="status-badge">ยังไม่เปิดรับงาน</span> : null}
            </div>
            {/* No portfolio link here: the readiness note below holds the page's one link to it (pSEO plan). */}
            {locked ? <p className="locked-note">{site.fit}</p> : null}
            <Link className="pseo-home-link" href={servicePath}>ดู service page <span aria-hidden="true">↗</span></Link>
          </div>
        </section>

        <section className="folio-parties" aria-label="ขอบเขตของ vertical">
          <p className="folio-parties-title" aria-hidden="true">คู่กรณีและเรื่อง</p>
          <dl>
            <div><dt>สำหรับใคร</dt><dd>{site.buyer}</dd></div>
            <div><dt>เริ่มจาก</dt><dd>{site.offer}</dd></div>
            <div><dt>สถานะ</dt><dd>{readiness.label}</dd></div>
          </dl>
        </section>

        <section className="folio-clause" aria-labelledby="clause-1">
          <p className="folio-margin"><span className="folio-num">ข้อ 1</span><span>โจทย์</span></p>
          <div className="folio-body">
            <h2 id="clause-1">โจทย์ที่ต้องทำให้เห็นชัด</h2>
            <p className="folio-lead">{site.problem}</p>
          </div>
        </section>

        <section id="offer" className="folio-clause" aria-labelledby="clause-2">
          <p className="folio-margin"><span className="folio-num">ข้อ 2</span><span>ขอบเขต</span></p>
          <div className="folio-body">
            <h2 id="clause-2"><LangText text={site.offer} /></h2>
            <p>{site.offerDetail}</p>
            <ol className="folio-subclauses">
              <li>
                <span className="folio-subnum">2.1</span>
                <div><h3>ขอบเขตตั้งต้น</h3><ol className="folio-items">{site.scope.map((item, index) => <li key={item}><span aria-hidden="true">({subClause[index]})</span><strong><LangText text={item} /></strong></li>)}</ol></div>
              </li>
              <li><span className="folio-subnum">2.2</span><div><h3>สิ่งที่ต้อง build</h3><p><LangText text={site.asset} /></p></div></li>
              <li><span className="folio-subnum">2.3</span><div><h3>fit ตอนนี้</h3><p>{site.fit}</p></div></li>
            </ol>
          </div>
        </section>

        <section id="flow" className="folio-clause flow-section" aria-labelledby="flow-title">
          <p className="folio-margin"><span className="folio-num">ข้อ 3</span><span>ลำดับงาน</span></p>
          <div className="folio-body">
            <h2 id="flow-title">ขั้นตอนทำงาน</h2>
            <FlowDiagram spec={serviceFlow} ariaLabel={`${site.offer}: ${pseoService.workflow.join(' → ')}`} />
          </div>
        </section>

        <section id="readiness" className="folio-clause folio-closing" aria-labelledby="clause-4">
          <p className="folio-margin"><span className="folio-num">ข้อ 4</span><span>ข้อสุดท้าย</span></p>
          <div className="folio-body">
            <h2 id="clause-4">สถานะที่พูดได้ตรง ๆ</h2>
            <p>หน้านี้เป็นตัวอย่างแนวคิดบริการ ยังไม่มีแบบฟอร์มรับงานและไม่เก็บข้อมูลลูกค้า</p>
            <div className="readiness-note"><strong>{readiness.label}</strong><p>{readiness.note}</p>{/* No inquiry call to action until the readiness gate opens intake (AGENTS.md); point to the portfolio instead. */}<a className="readiness-link" href={portfolioHref}>ดูทั้ง 14 กลุ่มงาน <span aria-hidden="true">↗</span></a></div>
          </div>
        </section>

        <footer className="site-footer folio-footer">
          <div className="folio-signoff" aria-hidden="true"><i /><span>ท้ายเอกสาร</span></div>
          <span>SE / {site.name}</span><span>ตัวอย่างบริการ · ไม่มีชื่อหรือผลงานลูกค้า</span><SiteLinks />
        </footer>
      </main>
    </div>
  );
}
