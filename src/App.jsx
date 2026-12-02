import { useState } from "react";
import "./App.css";

function App() {
  const [longUrl, setLongUrl] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    try {
      const parsedUrl = new URL(longUrl.trim());

      if (
        parsedUrl.protocol !== "http:" &&
        parsedUrl.protocol !== "https:"
      ) {
        throw new Error("Invalid URL");
      }

      setMessage(
        "Your URL is valid! Next, we'll connect the backend to create a short link."
      );
      setMessageType("success");
    } catch {
      setMessage("Please enter a valid URL starting with https:// or http://.");
      setMessageType("error");
    }
  }

  return (
    <div className="app">
      {/* Navigation */}
      <header className="navbar">
        <a href="#" className="brand">
          <span className="brand-icon">Z</span>
          <span>ZyrLink</span>
        </a>

        <nav className="nav-links">
          <a href="#how-it-works">How it works</a>
          <a href="#features">Features</a>
        </nav>

        <a href="#shorten" className="nav-button">
          Get started <span>↗</span>
        </a>
      </header>

      {/* Main hero section */}
      <main>
        <section className="hero">
          <div className="eyebrow">
            <span className="status-dot"></span>
            SIMPLE LINKS. BIG POSSIBILITIES.
          </div>

          <h1>
            Make your links
            <br />
            <span>shorter.</span>
          </h1>

          <p className="hero-description">
            Long URLs are difficult to share. Make them short,
            simple, and easy to remember with ZyrLink.
          </p>

          {/* URL input form */}
          <form
            className="shortener-card"
            id="shorten"
            onSubmit={handleSubmit}
          >
            <label htmlFor="long-url">Paste your long URL</label>

            <div className="input-row">
              <div className="input-wrapper">
                <span className="link-icon">↗</span>

                <input
                  id="long-url"
                  type="url"
                  placeholder="https://example.com/your-long-url"
                  value={longUrl}
                  onChange={(event) => {
                    setLongUrl(event.target.value);
                    setMessage("");
                  }}
                  required
                />
              </div>

              <button type="submit" className="shorten-button">
                Shorten URL <span>→</span>
              </button>
            </div>

            <p className="form-note">
              Free to use. Simple to share.
            </p>

            {message && (
              <p className={`form-message ${messageType}`} role="status">
                {message}
              </p>
            )}
          </form>

          <div className="hero-note">
            Made for sharing. Designed for simplicity.
          </div>
        </section>

        {/* How it works section */}
        <section className="info-section" id="how-it-works">
          <div className="section-heading">
            <span>HOW IT WORKS</span>
            <h2>Three steps. One shorter link.</h2>
            <p>Getting started with ZyrLink is simple.</p>
          </div>

          <div className="steps-grid">
            <article className="step-card">
              <div className="step-number">01</div>
              <h3>Paste your URL</h3>
              <p>Enter the long website link you want to shorten.</p>
            </article>

            <article className="step-card">
              <div className="step-number">02</div>
              <h3>Shorten your link</h3>
              <p>We'll turn your long URL into a compact link.</p>
            </article>

            <article className="step-card">
              <div className="step-number">03</div>
              <h3>Share it anywhere</h3>
              <p>Copy your short link and share it with anyone.</p>
            </article>
          </div>
        </section>

        {/* Features section */}
        <section className="features-section" id="features">
          <div className="section-heading">
            <span>WHY ZYRLINK?</span>
            <h2>Small links. Big convenience.</h2>
          </div>

          <div className="features-grid">
            <article className="feature-card">
              <div className="feature-icon">✦</div>
              <h3>Simple</h3>
              <p>Shorten lengthy URLs without unnecessary steps.</p>
            </article>

            <article className="feature-card">
              <div className="feature-icon">↗</div>
              <h3>Shareable</h3>
              <p>Make your links easier to share across platforms.</p>
            </article>

            <article className="feature-card">
              <div className="feature-icon">⌁</div>
              <h3>Clean design</h3>
              <p>A simple experience that keeps things organized.</p>
            </article>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <a href="#" className="brand">
          <span className="brand-icon">Z</span>
          <span>ZyrLink</span>
        </a>

        <p>Short links. Big reach.</p>
        <span>© 2026 ZyrLink. Built with React.</span>
      </footer>
    </div>
  );
}

export default App;