const locations = [
  ["中国移动 China Mobile", "政通路91号", "No. 91 Zhengtong Road", "09:00–18:30"],
  ["中国联通 China Unicom", "北区学生公寓36号楼地下一层", "B1, Building 36, North Student Dormitory (on campus)", "021-61442020"],
  ["中国联通 China Unicom", "黄兴路1737号九隆坊内（近国顺东路）", "Jiulongfang, No. 1737 Huangxing Road (near Guoshun East Road)", "10:00–19:00"],
  ["中国电信 China Telecom", "政立路809号", "No. 809 Zhengli Road", "10:00–19:00"],
];

const requiredItems = [
  <>Download the <b>Health Examination Application Form</b> from the booking website, print it double-sided, complete it and bring it with you</>,
  <>Download the <b>Informed Consent Form</b> from the booking website, print it double-sided, complete it and bring it with you</>,
  <>Original passport</>,
  <>One passport copy: photo page + visa page + latest entry-stamp page</>,
  <>Three identical <b>37 mm × 48 mm</b> colour photos taken within the last six months — full face, without a hat</>,
  <>Original and one copy of your <b>Admission Notice</b></>,
];

function Heading({ n, label, children, note }: {
  n: string; label: string; children: React.ReactNode; note: string;
}) {
  return (
    <div className="heading">
      <span>{n}</span>
      <div><small>{label}</small><h2>{children}</h2><p>{note}</p></div>
    </div>
  );
}

function Checklist({ children }: { children: React.ReactNode }) {
  return (
    <label className="check">
      <input type="checkbox" /><i aria-hidden="true" /><span>{children}</span>
    </label>
  );
}

export default function Home() {
  return (
    <main>
      <header>
        <a href="#top" className="brand"><img src="/study-at-fudan.png" alt="Study at Fudan" /></a>
        <nav><a href="#mobile">Mobile & Wi-Fi</a><a href="#insurance">Insurance</a><a href="#medical">Medical Exam</a><a href="#tips">Practical Tips</a></nav>
      </header>

      <section className="hero" id="top">
        <div className="wrap hero-grid">
          <div>
            <p className="kicker">International Student Arrival Guide</p>
            <h1>Your first-day setup at Fudan</h1>
            <p className="lead">Follow these steps in order. Complete insurance and book your medical examination on the same day you receive your Chinese mobile number.</p>
          </div>
          <aside className="before">
            <em>Before you fly</em>
            <strong>Activate at least 3 days of roaming.</strong>
            <p>You need internet before your Chinese SIM and campus Wi-Fi are ready. Some overseas apps may not be accessible in mainland China.</p>
          </aside>
        </div>
      </section>

      <section className="route">
        <div className="wrap">
          <div className="route-title"><small>DO THIS IN ORDER</small><b>Steps 2 and 3: complete on the same day</b></div>
          <div className="route-flow">
            <a href="#mobile" className="route-card first"><i>1</i><span><b>Get a mobile number</b><small>Required for verification</small></span></a>
            <div className="arrow">→</div>
            <div className="route-branch">
              <a href="#insurance" className="route-card"><i>2</i><span><b>Buy insurance</b><small>Online at lxbx.net</small></span></a>
              <a href="#medical" className="route-card urgent"><i>3</i><span><b>Book the medical exam</b><small>Slots fill up quickly</small></span></a>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="mobile">
        <div className="wrap">
          <Heading n="01" label="FIRST PRIORITY" note="Bring your original passport and register the SIM card under your own name.">Get a Chinese mobile number</Heading>
          <div className="cols">
            <article className="card">
              <h3>Official service points</h3>
              <div className="locations">
                {locations.map(([name, addressZh, addressEn, info], i) => (
                  <div className={i === 1 ? "location recommended" : "location"} key={i}>
                    <div>
                      <b>{name}</b>
                      {i === 1 && <em>Recommended · On campus</em>}
                      <p className="address-zh">{addressZh}</p>
                      <p>{addressEn}</p>
                    </div>
                    <span>{info}</span>
                  </div>
                ))}
              </div>
            </article>
            <article className="card navy">
              <h3>What to do</h3>
              {["Bring your original passport.", "Compare mobile data and dorm broadband packages.", "Register the SIM card using your passport.", "Keep the number active for verification messages."].map((x, i) =>
                <div className="mini-step" key={x}><i>{i + 1}</i><p>{x}</p></div>
              )}
              <p className="tip">Use an official operator or campus service point. Do not buy a SIM card from an unknown individual.</p>
            </article>
          </div>

          <div className="subhead"><div><small>DORMITORY INTERNET</small><h3>Choose your Wi-Fi option</h3></div><b>Router may be required</b></div>
          <div className="wifi">
            <article className="wifi-card featured">
              <small>OPERATOR BROADBAND</small><h3>中国联通 China Unicom</h3><strong>Approx. RMB 590/year</strong>
              <ul><li>Previous combined SIM + dorm broadband offer</li><li>Available in <b>主楼 Main Building</b>, <b>辅楼 Supplementary Building</b> and <b>亚青 Asian Youth Center</b></li><li>Apply at B1, Building 36 with your passport</li><li>Buy a Wi-Fi router separately</li></ul>
            </article>
            <article className="wifi-card">
              <small>FUDAN SUBSCRIPTION</small><h3>iFudan.stu</h3><strong>RMB 30/month</strong>
              <ul><li>Wi-Fi subscription provided by Fudan University</li><li>Available in <b>主楼 Main Building only</b></li><li>Enquiries: <a href="mailto:urp@fudan.edu.cn">urp@fudan.edu.cn</a></li><li>Open: <code>10.108.255.18:8800</code></li><li>Login: <code>10.102.250.36</code></li></ul>
            </article>
            <article className="wifi-card">
              <small>QUICK COMPARISON</small><h3>Which one should I use?</h3><strong>Check your building</strong>
              <ul><li><b>主楼 Main Building:</b> China Unicom or iFudan.stu</li><li><b>辅楼 Supplementary Building:</b> China Unicom</li><li><b>亚青 Asian Youth Center:</b> China Unicom</li><li>Confirm compatibility before buying a router</li></ul>
            </article>
          </div>
        </div>
      </section>

      <section className="section pale" id="insurance">
        <div className="wrap">
          <Heading n="02" label="DO THIS THE SAME DAY" note="You need your Chinese mobile number to register and receive verification messages.">Purchase medical insurance</Heading>
          <div className="cols insurance-cols">
            <article className="card insurance-steps">
              {[
                ["Open the insurance website", "Go to the official online purchase page."],
                ["Register and log in", "Use your personal details and Chinese mobile number."],
                ["Select Fudan University", "Choose it when the university selection window appears."],
                ["Choose a plan and pay", "Review the coverage and keep the receipt."],
              ].map(([title, desc], i) => <div className="insurance-step" key={title}><i>{i + 1}</i><div><h3>{title}</h3><p>{desc}</p></div></div>)}
              <a className="open-button" href="https://lxbx.net/home" target="_blank" rel="noreferrer">Open lxbx.net <span>↗</span></a>
            </article>
            <aside className="card plans">
              <small>ANNUAL PLANS</small><h3>Choose based on your needs</h3>
              <div className="plan-grid">{["RMB 800", "RMB 1,000", "RMB 1,200", "RMB 1,800"].map((p, i) => <div className={i === 0 ? "plan minimum" : "plan"} key={p}><b>{p}</b><span>{i === 0 ? "Minimum plan" : "Optional plan"}</span></div>)}</div>
              <p>Check the current benefits and exclusions on the website before purchasing.</p>
            </aside>
          </div>
        </div>
      </section>

      <section className="section" id="medical">
        <div className="wrap">
          <Heading n="03" label="BOOK IMMEDIATELY" note="Appointment slots can fill up quickly during the student arrival period.">Medical examination</Heading>
          <div className="cols medical-cols">
            <article className="card">
              <h3>Book in WeChat</h3>
              <div className="medical-flow">
                {["Scan the QR code with WeChat", "Complete real-name verification", "Enter your passport details and Chinese mobile number", "Select the service shown below", "Choose a date and save the confirmation"].map((x, i) => <div key={x}><i>{i + 1}</i><p>{x}</p>{i < 4 && <b>↓</b>}</div>)}
              </div>
              <p className="service">Health Administration &amp; Physical Verification for Foreigners &amp; Overseas Chinese</p>
            </article>
            <aside className="card qr">
              <small>SHANGHAI INTERNATIONAL TRAVEL HEALTHCARE CENTER</small><h3>Scan to book</h3>
              <img src="/medical-booking-qr.png" alt="Medical examination booking QR code" />
              <p>Open with WeChat. A Chinese mobile number is required.</p>
            </aside>
          </div>

          <div className="subhead checklist-title"><div><small>APPOINTMENT CHECKLIST</small><h3>Prepare before you go</h3></div><p>Tick each item as you prepare it.</p></div>
          <div className="check-grid">
            <article className="card check-card">
              <h3>Required for all students</h3>
              {requiredItems.map((x, i) => <Checklist key={i}>{x}</Checklist>)}
            </article>
            <article className="card check-card">
              <h3>If examined overseas within 6 months</h3>
              <Checklist>Original overseas health examination record</Checklist>
              <Checklist>Original laboratory test reports</Checklist>
              <Checklist>Original X-ray film</Checklist>
              <p className="note">The record should be issued by a hospital designated by the Chinese embassy or consulate in your country or region. Acceptance is decided by the centre.</p>
            </article>
          </div>
          <div className="alerts"><div className="red"><b>Fast for 5 hours</b><span>Water is allowed.</span></div><div className="blue"><b>Arrive 15 minutes early</b><span>Bring all originals, copies, photos and signed forms.</span></div></div>
          <article className="result">
            <div><small>AFTER THE EXAMINATION</small><h3>Receive your report</h3></div>
            <div><p><b>Collection:</b> In person or arrange delivery at the centre.</p><p><b>Timing:</b> Usually the third working day after the examination.</p><p><b>Follow-up:</b> The centre will contact you if re-examination is required.</p></div>
          </article>
        </div>
      </section>

      <section className="section pale" id="tips">
        <div className="wrap">
          <Heading n="04" label="FROM EXPERIENCE" note="A little preparation before arrival can make your first few days much easier.">Practical arrival tips</Heading>
          <div className="tips-grid">
            <article className="tip-card">
              <span>01</span>
              <div>
                <h3>Keep 1–2 hotel nights as a buffer</h3>
                <p>Your room may still need cleaning or other move-in preparation, so it may not be ready immediately. If you do not secure a university dormitory, finding and renting an apartment will also take time.</p>
              </div>
            </article>
            <article className="tip-card">
              <span>02</span>
              <div>
                <h3>Order essentials before arrival</h3>
                <p>During the start-of-semester period, shopping in person can be inconvenient and online deliveries may take longer. Order essentials early through Taobao, JD.com or Pinduoduo, and send them to a parcel station near your dormitory or rented apartment.</p>
              </div>
            </article>
          </div>
          <div className="delivery-address">
            <div><small>DELIVERY ADDRESS NEAR THE INTERNATIONAL STUDENT DORMITORY</small><h3>Copy this Chinese address when placing your order</h3></div>
            <div className="address-box" aria-label="Chinese delivery address">
              上海市杨浦区五角场街道 复旦大学邯郸校区北区学生公寓北区菜鸟驿站
            </div>
          </div>
        </div>
      </section>

      <section className="contributor" id="contributor">
        <div className="wrap contributor-grid">
          <div className="portrait">
            <img src="/leng-zhan-xing.jpg" alt="LENG ZHAN XING at the Summer Palace in Beijing" />
          </div>
          <div className="contributor-copy">
            <small>GUIDE CONTRIBUTOR</small>
            <h2>林展星 · LENG ZHAN XING</h2>
            <p className="country">马来西亚 · Malaysia</p>
            <dl>
              <div><dt>Intake</dt><dd>Year 3 · 2023 Intake</dd></div>
              <div><dt>Programme</dt><dd>Computer Science</dd></div>
              <div><dt>School</dt><dd>College of Computer Science and Artificial Intelligence</dd></div>
              <div><dt>Contact</dt><dd><a href="mailto:star.zxleng@gmail.com">star.zxleng@gmail.com</a></dd></div>
            </dl>
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div className="footer-title">
            <span>UNOFFICIAL GUIDE</span>
            <b>Fudan International Student Arrival Experience Sharing</b>
          </div>
          <p>
            This guide is based on personal experience and information from
            previous orientation handbooks. It may not be complete or entirely
            accurate, and details may change over time. Please confirm all
            prices, plans, locations, opening hours and procedures with Fudan
            University or the relevant official service provider before arrival
            or taking action.
          </p>
        </div>
      </footer>
    </main>
  );
}
