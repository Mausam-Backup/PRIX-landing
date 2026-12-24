/**
 * Site header navbar (matte black pill in light mode, citron volt pill in dark mode).
 * Interactive runner, mobile drawer, and theme toggle bind via controllers/main.js & experience.js.
 */
export function SiteHeader() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="mast">
        <div className="wrap bar">
          <a href="#top" className="wordmark" aria-label="PRIX home">
            <svg className="wm-mark" viewBox="0 0 42 36" aria-hidden="true">
              <use href="#prix-path" />
            </svg>
            <svg className="wordmark-matrix" viewBox="0 0 224 70" aria-hidden="true">
              <use className="wm-dim" href="#prix-matrix-dim" />
              <use className="wm-lit" href="#prix-matrix-lit" />
            </svg>
          </a>
          <nav aria-label="Main" id="nav">
            <span id="runner" aria-hidden="true" />
            <a href="#workflow">How it works</a>
            <a href="#features">Features</a>
            <a href="#explorer">Impact map</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
            <a
              className="phone-docs"
              href="https://github.com/Rachit-Tiwari-7/PRIX"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </nav>
          <div className="actions">
            <a
              className="repo"
              href="https://github.com/Rachit-Tiwari-7/PRIX"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg className="icon brand" aria-hidden="true">
                <use href="#github" />
              </svg>
              GitHub
            </a>
            <button id="theme" type="button" aria-label="Switch to dark mode">
              <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
                <use className="night" href="#moon" />
                <use className="day" href="#sun" />
              </svg>
            </button>
            <a className="button dark small" href="#setup">
              Get started
            </a>
            <button
              className="toggle"
              type="button"
              aria-expanded="false"
              aria-controls="nav"
              aria-label="Open menu"
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
