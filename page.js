import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <header className="site-header">
        <div className="container nav">
          <div className="brand">
            <img src="/logo.png" alt="Oleas Real Estate logo" className="brand-logo" />
            <div>
              <div className="brand-title">OLEAS</div>
              <div className="brand-subtitle">REAL ESTATE</div>
            </div>
          </div>

          <nav className="nav-links">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#agent">Agent</a>
            <a href="#contact">Contact</a>
          </nav>

          <Link href="https://laisdamaso.kw.com" className="button button-outline">
            View Listings
          </Link>
        </div>
      </header>

      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">Luxury • Trust • Growth</p>
            <h1>Elegant real estate service, rooted in trust.</h1>
            <p className="hero-text">
              Oleas Real Estate combines refined branding, personalized service, and market knowledge
              to help clients rent, buy, and invest in Florida with confidence.
            </p>

            <div className="button-row">
              <Link href="https://laisdamaso.kw.com" className="button button-solid">
                Explore Properties
              </Link>
              <a href="#contact" className="button button-outline subtle">
                Get In Touch
              </a>
            </div>
          </div>

          <div className="hero-card">
            <img src="/logo.png" alt="Oleas Real Estate" className="hero-logo" />
            <div className="hero-card-copy">
              Inspired by nature and elevated by sophistication, Oleas represents stability,
              prosperity, and a tailored real estate experience.
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">About Oleas</p>
            <h2>A brand rooted in elegance, trust, and long-term value.</h2>
          </div>
          <div>
            <p>
              Oleas Real Estate was created to offer more than a transaction. Our mission is to guide
              clients through every step of the real estate journey with care, strategy, and clarity.
              Inspired by the tree in our identity, we represent strong foundations, growth, and prosperity.
            </p>
            <p>
              Whether you are searching for a rental, buying your next home, or exploring investment
              opportunities in Florida, Oleas delivers a polished and personalized experience designed
              to help you move with confidence.
            </p>
          </div>
        </div>
      </section>

      <section id="services" className="section section-soft">
        <div className="container">
          <p className="eyebrow">Services</p>
          <h2>A full-service real estate experience.</h2>

          <div className="cards cards-3">
            <article className="card">
              <div className="card-line" />
              <h3>Rent</h3>
              <p>
                Helping tenants find the right property with speed, guidance, and support from search to approval.
              </p>
            </article>

            <article className="card">
              <div className="card-line" />
              <h3>Buy</h3>
              <p>
                Personalized assistance for buyers looking for a home, a second property, or a relocation opportunity.
              </p>
            </article>

            <article className="card">
              <div className="card-line" />
              <h3>Invest</h3>
              <p>
                Strategic support for investors seeking value, growth, and opportunities across the Florida market.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section id="agent" className="section">
        <div className="container split split-center">
          <div className="photo-wrap">
            <img src="/profile.jpeg" alt="Lais Damaso" className="profile-photo" />
          </div>

          <div>
            <p className="eyebrow">Meet Lais</p>
            <h2>A personalized real estate experience with Lais Damaso.</h2>
            <p>
              Lais Damaso is dedicated to helping clients navigate the Florida real estate market with
              confidence, clarity, and personal attention. With a refined approach and a strong commitment
              to service, she works closely with renters, buyers, and investors to identify the right
              opportunities and make each step of the process feel simple and strategic.
            </p>
            <p>
              Through Oleas Real Estate, Lais combines elegant branding with responsive support, creating
              a client experience that feels professional, welcoming, and results-driven.
            </p>

            <Link href="https://laisdamaso.kw.com" className="button button-solid">
              View My Keller Williams Page
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-gold">
        <div className="container center">
          <p className="eyebrow">Connected Platform</p>
          <h2>Browse more opportunities through our Keller Williams page.</h2>
          <p className="narrow">
            Oleas Real Estate is linked to our Keller Williams platform, giving you access to current
            listings, additional property options, and a wider network of real estate opportunities.
          </p>
          <Link href="https://laisdamaso.kw.com" className="button button-solid">
            Visit laisdamaso.kw.com
          </Link>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="container contact-grid">
          <div className="contact-copy">
            <p className="eyebrow">Lead Form</p>
            <h2>Let’s find your next opportunity.</h2>
            <p>
              Share your information and a few details about what you are looking for. This form is ready
              for lead capture and can later be connected to your email, CRM, or automation tool.
            </p>

            <div className="info-card">
              <div className="info-label">Website</div>
              <Link href="https://laisdamaso.kw.com" className="info-link">
                laisdamaso.kw.com
              </Link>
            </div>

            <div className="info-card">
              <div className="info-label">Brand Style</div>
              <div>Luxury, natural elegance, strong roots, and trusted service.</div>
            </div>
          </div>

          <form className="lead-form">
            <label>
              <span>Full Name</span>
              <input type="text" placeholder="Your full name" />
            </label>

            <label>
              <span>Email</span>
              <input type="email" placeholder="Your email address" />
            </label>

            <label>
              <span>Phone</span>
              <input type="tel" placeholder="Your phone number" />
            </label>

            <label>
              <span>What are you looking for?</span>
              <select defaultValue="Renting">
                <option>Renting</option>
                <option>Buying</option>
                <option>Investing</option>
                <option>Relocation</option>
              </select>
            </label>

            <label>
              <span>Message</span>
              <textarea rows="5" placeholder="Tell us what type of property you are looking for" />
            </label>

            <button type="submit" className="button button-solid submit-button">
              Submit Inquiry
            </button>
          </form>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          © 2026 Oleas Real Estate. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
