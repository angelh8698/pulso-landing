export default function Home() {
  return (
    <>
      <nav>
        <a href="#" className="nav-logo">PULSO</a>
        <ul className="nav-links">
          <li><a href="#">Product</a></li>
          <li><a href="#">Use Cases</a></li>
          <li><a href="#">Pricing</a></li>
          <li><a href="#">About</a></li>
        </ul>
        <button className="nav-cta">Request Access</button>
      </nav>

      <section className="hero">
        <div className="hero-left">
          <div className="hero-eyebrow">
            <span className="eyebrow-line"></span>
            Account Intelligence for Hospitality
          </div>
          <h1 className="hero-title">
            Feel the<br />
            <em>pulse</em><br />
            of your<br />
            operation.
          </h1>
          <div className="hero-bottom">
            <p className="hero-body">
              Multi-unit restaurant groups run on instinct. Pulso gives your instinct data — surfacing revenue signals, operational drift, and account health across every location, in plain language.
            </p>
            <div className="hero-actions">
              <button className="btn-primary">Request Early Access</button>
              <button className="btn-ghost">See How It Works</button>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="dashboard-preview">
            <span className="preview-corner-ast tl">*</span>
            <span className="preview-corner-ast tr">*</span>
            <span className="preview-corner-ast bl">*</span>
            <span className="preview-corner-ast br">*</span>
            <div className="preview-header">
              <div>
                <div className="preview-label">Weekly Operations Report</div>
                <div className="preview-title">Toro Group</div>
              </div>
              <div className="preview-date">
                Week of Oct 14 – 20<br />
                <span style={{ color: 'var(--brown)', fontSize: '0.6rem' }}>3 Locations Active</span>
              </div>
            </div>
            <div className="preview-metrics">
              <div className="metric-cell">
                <div className="metric-lbl">Group Revenue</div>
                <div className="metric-val">$84K</div>
                <div className="metric-delta">↑ 11% vs last week</div>
              </div>
              <div className="metric-cell">
                <div className="metric-lbl">Avg Covers / Day</div>
                <div className="metric-val">312</div>
                <div className="metric-delta">↑ 4% vs prior</div>
              </div>
              <div className="metric-cell">
                <div className="metric-lbl">Avg Ticket</div>
                <div className="metric-val">$47</div>
                <div className="metric-delta">— flat</div>
              </div>
            </div>
            <div className="preview-chart">
              <div className="chart-label">Revenue by Location — 7 Day</div>
              <svg viewBox="0 0 440 80" style={{ width: '100%', height: '80px' }}>
                <line x1="0" y1="20" x2="440" y2="20" stroke="rgba(44,35,24,0.07)" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="0" y1="50" x2="440" y2="50" stroke="rgba(44,35,24,0.07)" strokeWidth="1" strokeDasharray="3 3" />
                <polyline points="0,55 70,48 140,38 210,42 280,28 350,22 440,16" fill="none" stroke="var(--brown)" strokeWidth="1.5" className="chart-line-anim" />
                <polyline points="0,62 70,60 140,58 210,55 280,52 350,48 440,44" fill="none" stroke="var(--ink-mid)" strokeWidth="1" opacity="0.6" />
                <polyline points="0,65 70,68 140,64 210,60 280,65 350,62 440,58" fill="none" stroke="var(--ink-light)" strokeWidth="1" opacity="0.5" />
                <circle cx="440" cy="16" r="3" fill="var(--brown)" />
                <circle cx="440" cy="44" r="2.5" fill="var(--ink-mid)" opacity="0.6" />
                <circle cx="440" cy="58" r="2.5" fill="var(--ink-light)" opacity="0.5" />
                <text x="2" y="76" fontFamily="'DM Mono', monospace" fontSize="7" fill="var(--ink-light)">Mon</text>
                <text x="126" y="76" fontFamily="'DM Mono', monospace" fontSize="7" fill="var(--ink-light)">Wed</text>
                <text x="268" y="76" fontFamily="'DM Mono', monospace" fontSize="7" fill="var(--ink-light)">Fri</text>
                <text x="415" y="76" fontFamily="'DM Mono', monospace" fontSize="7" fill="var(--ink-light)">Sun</text>
              </svg>
            </div>
            <div className="preview-insight">
              Flagship Midtown is outpacing your other two locations by 34% in revenue per cover. Friday dinner service is your strongest window — and your most understaffed.
            </div>
          </div>
        </div>
      </section>

      <div className="logos-bar">
        <span className="logos-label">Trusted by operators</span>
        <div className="logos-divider"></div>
        <div className="logos-list">
          <span className="logo-item">TORO GROUP</span>
          <span className="logo-item">MAISON SF</span>
          <span className="logo-item">BODEGA COLLECTIVE</span>
          <span className="logo-item">PLANTA HOSPITALITY</span>
          <span className="logo-item">PALCO DINING</span>
        </div>
      </div>

      <section className="section">
        <div className="section-inner">
          <div className="section-header">
            <span className="section-number">01 — Process</span>
            <h2 className="section-heading">
              From raw data<br />to <em>plain language</em><br />in 48 hours.
            </h2>
          </div>
          <div className="steps-grid">
            <div className="step">
              <div className="step-num">Step 01</div>
              <div className="step-title">Connect Your Stack</div>
              <p className="step-body">Pulso integrates with your existing POS, reservation system, and labor tools. No migration, no new software. We read what you already have.</p>
              <span className="step-ast">*</span>
            </div>
            <div className="step">
              <div className="step-num">Step 02</div>
              <div className="step-title">We Read the Signal</div>
              <p className="step-body">Our intelligence layer processes operational data across all locations — identifying patterns, anomalies, and trends your team wouldn&apos;t have time to find manually.</p>
              <span className="step-ast">*</span>
            </div>
            <div className="step">
              <div className="step-num">Step 03</div>
              <div className="step-title">You Get the Answer</div>
              <p className="step-body">Every week, Pulso delivers a living report in plain English — no pivot tables, no dashboards to decode. Just what&apos;s working, what&apos;s slipping, and what to do next.</p>
              <span className="step-ast">*</span>
            </div>
          </div>
        </div>
      </section>

      <section className="signal-section">
        <div className="signal-inner">
          <div>
            <div className="signal-label">The Intelligence Layer</div>
            <h2 className="signal-heading">
              Know before<br />it shows up<br />in the <em>numbers.</em>
            </h2>
            <p className="signal-body">
              Most operators find out something&apos;s wrong at the end of the month. Pulso reads your operation in real time — surfacing revenue drift, staffing inefficiencies, and menu performance before they compound into problems.
            </p>
            <div className="signal-stats">
              <div className="stat-item">
                <div className="stat-val">3.2×</div>
                <div className="stat-lbl">faster issue detection</div>
              </div>
              <div className="stat-item">
                <div className="stat-val">48hr</div>
                <div className="stat-lbl">to first insight</div>
              </div>
              <div className="stat-item">
                <div className="stat-val">12%</div>
                <div className="stat-lbl">avg revenue lift, 90 days</div>
              </div>
              <div className="stat-item">
                <div className="stat-val">0</div>
                <div className="stat-lbl">new dashboards to learn</div>
              </div>
            </div>
          </div>
          <div className="signal-visual">
            <div className="signal-visual-header">Live Signal Feed — Toro Midtown</div>
            <div className="alert-item">
              <div className="alert-dot orange"></div>
              <div>
                <div className="alert-text">Friday dinner covers are 22% above forecast — kitchen ticket times trending long. Consider adding a prep shift Saturday AM.</div>
                <div className="alert-time">Today, 2:14 PM</div>
              </div>
            </div>
            <div className="alert-item">
              <div className="alert-dot warm"></div>
              <div>
                <div className="alert-text">The Wagyu Ribeye is your highest-margin item this week but ranked 4th in server recommendations. A training note could recover $800–1,200 weekly.</div>
                <div className="alert-time">Today, 9:02 AM</div>
              </div>
            </div>
            <div className="alert-item">
              <div className="alert-dot cool"></div>
              <div>
                <div className="alert-text">Bar revenue at the Downtown location is down 18% week-over-week. Correlates with a shift in your opening staff roster — worth a look.</div>
                <div className="alert-time">Yesterday, 6:45 PM</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="testimonial-section">
        <div className="testimonial-inner">
          <div style={{ marginBottom: '56px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--ink-light)', marginBottom: '12px' }}>02 — Operators</div>
              <h2 className="section-heading">From the floor.</h2>
            </div>
          </div>
          <div className="testimonial-grid">
            <div className="testimonial-card">
              <p className="testimonial-quote">I used to spend Sunday mornings pulling reports from three different systems. Now I wake up to one page that tells me exactly what happened and why. My team actually reads it.</p>
              <div className="testimonial-author">Marco R.</div>
              <div className="testimonial-role">COO — 4-Location Restaurant Group, NYC</div>
            </div>
            <div className="testimonial-card">
              <p className="testimonial-quote">The staffing insight alone paid for the first six months. We&apos;d been over-scheduling Thursday lunch for a year and had no idea. Pulso flagged it in week two.</p>
              <div className="testimonial-author">Sofia A.</div>
              <div className="testimonial-role">Director of Ops — Bodega Collective</div>
            </div>
            <div className="testimonial-card">
              <p className="testimonial-quote">It doesn&apos;t feel like software. It feels like having an analyst on call who actually knows what a Friday dinner rush looks like from the inside.</p>
              <div className="testimonial-author">David L.</div>
              <div className="testimonial-role">GM — Maison SF, 3 Locations</div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-flourish">
          <div className="flourish-line"></div>
          <span className="flourish-label">Early Access</span>
          <div className="flourish-line"></div>
        </div>
        <h2 className="cta-heading">
          The pulse is<br />already there.<br />
          <em>Start reading it.</em>
        </h2>
        <p className="cta-body">
          We&apos;re onboarding 20 restaurant groups in our founding cohort. Get a free operational health report — no commitment, no migration.
        </p>
        <div className="cta-form">
          <input type="email" className="cta-input" placeholder="your@restaurant.com" />
          <button className="cta-submit">Get My Report</button>
        </div>
        <p className="cta-note">* No credit card. No new software. Just your first signal.</p>
      </section>

      <footer>
        <div className="footer-logo">PULSO</div>
        <div className="footer-copy">© 2025 Pulso Inc. — New York</div>
        <ul className="footer-links">
          <li><a href="#">Privacy</a></li>
          <li><a href="#">Terms</a></li>
          <li><a href="#">Contact</a></li>
        </ul>
      </footer>
    </>
  );
}
