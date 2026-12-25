import Link from 'next/link';
import { pseoService } from '@/lib/pseo';
import { BrandMark, HeroArt } from '@/components/identity';
import { LangText } from '@/components/lang-text';
import SiteLinks, { portfolioHref } from '@/components/site-links';
import { type AgencyStatus, readinessCopy } from '@/lib/readiness';
import { site } from '@/lib/site';
import { serviceFlow } from '@/lib/service-flow';
import { FlowDiagram } from '@bookchaowalit/ui-flow-diagram';
import '@bookchaowalit/ui-flow-diagram/styles.css';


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
          <BrandMark />
          <span><strong>{site.name}</strong><small>{site.thaiName}</small></span>
        </a>
        <nav aria-label="เมนูหลัก"><a href="#offer">ขอบเขต</a><a href="#readiness">ความพร้อม</a><Link href={servicePath}>บริการ</Link></nav>
      </header>

      <main id="main-content" className="site-main folio">
        <section id="top" className="hero folio-title">
          <p className="folio-running" aria-hidden="true"><span>FOLIO {folio}</span><span>หน้า 1</span></p>
          <div className="hero-art folio-seal">
            <HeroArt />
            <p className="artifact-caption">{site.design.artifactCaption}</p>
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
            <Link className="pseo-home-link" href={servicePath}>ดูรายละเอียดบริการ <span aria-hidden="true">↗</span></Link>
          </div>
        </section>

        <section className="folio-parties" aria-label="สรุปบริการ">
          <dl>
            <div><dt>สำหรับใคร</dt><dd>{site.buyer}</dd></div>
            <div><dt>บริการแรก</dt><dd>{site.offer}</dd></div>
            <div><dt>สถานะ</dt><dd>{readiness.label}</dd></div>
          </dl>
        </section>

        <section className="folio-clause" aria-labelledby="clause-1">
          <p className="folio-margin"><span className="folio-num">ข้อ 1</span><span>โจทย์</span></p>
          <div className="folio-body">
            <h2 id="clause-1">ปัญหาที่อยากช่วยแก้</h2>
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
                <div><h3>ขอบเขตที่วางแผนไว้</h3><ol className="folio-items">{site.scopeLabels.map((item, index) => <li key={item}><span aria-hidden="true">({subClause[index]})</span><strong><LangText text={item} /></strong></li>)}</ol></div>
              </li>
              <li><span className="folio-subnum">2.2</span><div><h3>สิ่งที่จะได้</h3><ul className="plain-list">{pseoService.deliverables.map((item) => <li key={item}>{item}</li>)}</ul></div></li>
              <li><span className="folio-subnum">2.3</span><div><h3>สิ่งที่เรายังไม่อ้าง</h3><ul className="plain-list">{pseoService.evidence.map((item) => <li key={item}>{item}</li>)}</ul></div></li>
            </ol>
          </div>
        </section>

        <section id="flow" className="folio-clause flow-section" aria-labelledby="flow-title">
          <p className="folio-margin"><span className="folio-num">ข้อ 3</span><span>ลำดับงาน</span></p>
          <div className="folio-body">
            <h2 id="flow-title">เริ่มอย่างไร</h2>
            <FlowDiagram spec={serviceFlow} ariaLabel={`${site.offer}: ${pseoService.workflow.join(' → ')}`} />
          </div>
        </section>

        <section id="readiness" className="folio-clause folio-closing" aria-labelledby="clause-4">
          <p className="folio-margin"><span className="folio-num">ข้อ 4</span><span>ข้อสุดท้าย</span></p>
          <div className="folio-body">
            <h2 id="clause-4">ตอนนี้อยู่ขั้นไหน</h2>
            <p>หน้านี้เป็นตัวอย่างแนวคิดบริการ ยังไม่มีแบบฟอร์มรับงานและไม่เก็บข้อมูลลูกค้า</p>
            <div className="readiness-note"><strong>{readiness.label}</strong><p>{readiness.note}</p>{/* No inquiry call to action until the readiness gate opens intake (AGENTS.md); point to the portfolio instead. */}<a className="readiness-link" href={portfolioHref}>ดูทั้ง 14 กลุ่มงาน <span aria-hidden="true">↗</span></a></div>
          </div>
        </section>

        <footer className="site-footer folio-footer">
          <div className="folio-signoff" aria-hidden="true"><i /></div>
          <span>{site.name}</span><span>ตัวอย่างบริการ · ไม่มีชื่อหรือผลงานลูกค้า</span><SiteLinks />
        </footer>
      </main>
    </div>
  );
}
