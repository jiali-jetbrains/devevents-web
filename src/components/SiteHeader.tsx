export function SiteHeader() {
  const demoLabel = import.meta.env.VITE_DEMO_LABEL?.trim()

  return (
    <header className="site-header">
      <div className="shell">
        <div className="site-identity">
          <span className="wordmark">Dev<span>Events</span></span>
          <p>Workshops and talks for developers</p>
        </div>
        {demoLabel && <span className="environment-label">{demoLabel}</span>}
      </div>
    </header>
  )
}
