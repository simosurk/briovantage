"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main id="content" tabIndex={-1} className="shell page">
      <title>This page did not load — Brio VANTAGE</title>
      <meta name="description" content="This page did not load. Try again." />
      <header className="page-intro">
        <p className="kicker">Error</p>
        <h1>This page did not load.</h1>
        <p className="lede">Try again. If it keeps failing, the server log has the detail.</p>
      </header>
      <button type="button" className="btn btn-signal" onClick={() => reset()}>
        Try again
      </button>
    </main>
  );
}
