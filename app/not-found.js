import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-backdrop" aria-hidden="true">
        <div className="glow glow-one"></div>
        <div className="glow glow-two"></div>
        <div className="grid-fade"></div>
      </div>

      <div className="not-found-shell">
        <Link className="brand not-found-brand" href="/">
          <span className="brand-mark"></span>
          <span className="brand-text">Eisha Tabassum</span>
        </Link>

        <section className="not-found-card">
          <p className="eyebrow">404 Error</p>
          <span className="not-found-code">Lost in the system</span>
          <h1>We couldn&apos;t find the page you were looking for.</h1>
          <p>
            The route may have changed, the link may be outdated, or this page was never deployed
            in the first place.
          </p>

          <div className="not-found-actions">
            <Link className="button button-primary" href="/">
              Back to homepage
            </Link>
            <Link className="button button-secondary" href="/#contact">
              Contact me
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
