/**
 * Brand wordmark and emblem linking back to the top of the page.
 */
export default function Logo() {
  return (
    <a className="logo" href="#home" aria-label="Firevy home">
      <span className="logo-mark">f</span>
      <span>
        firevy<span className="logo-dot">.</span>
      </span>
    </a>
  );
}
