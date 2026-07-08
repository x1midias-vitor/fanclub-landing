const features = [
  ['Subscriptions', 'Recurring creator memberships with flexible tiers and clear access rules.'],
  ['Pay-per-view', 'Creators can publish premium posts, private drops and limited-access content.'],
  ['Tips', 'Fans can support creators with one-time tips and campaign-based unlocks.'],
  ['Wallet credits', 'A prepaid credit balance designed to reduce checkout friction for fans.'],
  ['Creator tools', 'Profiles, media publishing, scheduled posts and monetization controls.'],
  ['Compliance first', 'Age-restricted creator content with verification, moderation and removal workflows.'],
];

function Header() {
  return (
    <header className="container nav">
      <a className="logo" href="/">Fan<span>Club</span></a>
      <nav className="navlinks">
        <a href="#features">Features</a>
        <a href="#compliance">Compliance</a>
        <a href="/terms">Terms</a>
        <a href="/privacy">Privacy</a>
        <a className="button" href="/contact">Contact</a>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <span>© {new Date().getFullYear()} FanClub. Pre-launch platform.</span>
        <span><a href="/terms">Terms</a> · <a href="/privacy">Privacy</a> · <a href="/contact">Contact</a></span>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="container hero">
          <div>
            <div className="kicker">Creator monetization platform</div>
            <h1>Build paid creator communities with less friction.</h1>
            <p className="lead">
              FanClub is a pre-launch platform for verified creators to monetize through subscriptions, pay-per-view content, tips and an internal wallet/credits system.
            </p>
            <div className="actions">
              <a className="button primary" href="/contact">Request information</a>
              <a className="button" href="#features">View features</a>
            </div>
          </div>
          <div className="mockup" aria-hidden="true">
            <div className="screen">
              <div className="creator" />
              <div className="profile">
                <div className="avatar" />
                <h3>Creator profile</h3>
                <p className="small">Subscriptions · PPV · Tips · Wallet credits</p>
                <div className="row"><div className="pill" /><div className="pill" /></div>
                <div className="grid"><div className="tile" /><div className="tile" /><div className="tile" /></div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="container section">
          <h2>Designed for flexible creator revenue.</h2>
          <p className="intro">The product is being built for creators who need multiple monetization formats, clear access control and a fan experience that does not require repeated checkouts.</p>
          <div className="cards">
            {features.map(([title, text]) => (
              <article className="card" key={title}>
                <b>{title}</b>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="compliance" className="container section">
          <h2>Compliance and trust are part of the product.</h2>
          <p className="intro">FanClub is intended for legal content from verified adults only. The platform is being structured with moderation, creator verification and prohibited-content controls from the start.</p>
          <div className="compliance">
            <div className="check">Verified creators only: all creator accounts are intended to be 18+ and subject to identity verification.</div>
            <div className="check">Age-restricted content controls: the platform will include content policy enforcement and review workflows.</div>
            <div className="check">Payments architecture: users can add credits to an internal wallet and spend those credits on platform features.</div>
            <div className="check">Provider-ready: built to integrate with payment, on-ramp and compliance partners through a modular architecture.</div>
          </div>
        </section>

        <section className="container section">
          <div className="cta">
            <h2>Pre-launch partner review.</h2>
            <p className="intro" style={{ margin: '0 auto 24px' }}>We are currently evaluating payment and fiat-to-crypto partners for a U.S.-focused launch.</p>
            <a className="button primary" href="/contact">Contact the founder</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
